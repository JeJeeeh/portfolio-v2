"use client";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { WorkExperience } from "@/models/workExperience";
import { addWorkExperience } from "@/services/workExperienceService";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";

export default function AdminDataAddWorkPage() {
  const queryClient = useQueryClient();
  const router = useRouter();

  const mutation = useMutation({
    mutationFn: (data: WorkExperience) => addWorkExperience(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getAllWorkExperiences"] });
      router.push("/admin/data/work");
    },
  });

  const FormSchema = z.object({
    companyName: z.string().min(1, { message: "Company name is required." }),
    companyUrl: z.string().url({ message: "Invalid company URL" }),
    position: z.string().min(1, { message: "Position is required." }),
    startYear: z.coerce.number(),
    endYear: z.coerce.number(),
    projectTitle: z.string().min(1, { message: "Project title is required." }),
    projectDescription: z.string().optional(),
  });

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      companyName: "",
      companyUrl: "",
      position: "",
      startYear: 2020,
      endYear: 2020,
      projectTitle: "",
      projectDescription: "",
    },
  });

  const { control, handleSubmit } = form;

  const onSubmit = (values: z.infer<typeof FormSchema>) => {
    const req: WorkExperience = {
      company: {
        name: values.companyName,
        url: values.companyUrl,
      },
      position: values.position,
      workYear: {
        start: values.startYear,
        end: values.endYear,
      },
      project: {
        title: values.projectTitle,
        description: values.projectDescription,
      },
    };

    mutation.mutate(req);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <div className="text-2xl font-semibold">Add Work Experience</div>
        <Link href={"/admin/data/work"}>
          <Button>Back</Button>
        </Link>
      </div>
      <Form {...form}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="flex flex-col gap-2">
            <div className="text-xl font-semibold">Company</div>
            <FormField
              control={control}
              name={`companyName`}
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={control}
              name={`companyUrl`}
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormLabel>URL</FormLabel>
                  <FormControl>
                    <Input placeholder="URL" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={control}
              name={`position`}
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormLabel>Position</FormLabel>
                  <FormControl>
                    <Input placeholder="Position" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="flex flex-col gap-2">
            <div className="text-xl font-semibold">Year</div>
            <div className="flex gap-2">
              <FormField
                control={control}
                name={`startYear`}
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormLabel>Start</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="2000" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={control}
                name={`endYear`}
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormLabel>End</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="2000" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="text-xl font-semibold">Project</div>
            <FormField
              control={control}
              name={`projectTitle`}
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input placeholder="Title" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={control}
              name={`projectDescription`}
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Description..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <Button
            type="submit"
            className="w-full"
            disabled={!form.formState.isDirty}
          >
            Add Experience
          </Button>
        </form>
      </Form>
    </div>
  );
}
