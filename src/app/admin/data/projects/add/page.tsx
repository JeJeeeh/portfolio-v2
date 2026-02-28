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
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Project } from "@/models/project";
import { TechStack, TechStackResponse } from "@/models/techStack";
import { addProject } from "@/services/projectService";
import { getAllTechStacks } from "@/services/techStackService";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

export default function AdminDataAddProjectPage() {
  const queryClient = useQueryClient();
  const router = useRouter();

  const [selectedTech, setSelectedTech] = useState<
    Map<string, { name: string; slug: string }>
  >(new Map());

  const { data, isLoading } = useQuery<TechStackResponse[]>({
    queryKey: ["getAllTechStacksProject"],
    queryFn: getAllTechStacks,
  });

  const mutation = useMutation({
    mutationFn: (data: Project) => addProject(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getAllProjects"] });
      router.push("/admin/data/projects");
    },
  });

  const FormSchema = z.object({
    name: z.string().min(1, { message: "Project name is required." }),
    slug: z.string().min(1, { message: "Slug is required" }),
    tags: z.string().min(1, { message: "Tags is required" }),
    introduction: z
      .string()
      .min(1, { message: "Project introduction is required." }),
    description: z.string(),
    imageUrl: z.string(),
  });

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      name: "",
      slug: "",
      tags: "",
      introduction: "",
      description: "",
      imageUrl: "",
    },
  });

  const { control, handleSubmit } = form;

  const onSubmit = (values: z.infer<typeof FormSchema>) => {
    const req: Project = {
      ...values,
      techstacks: Array.from(selectedTech.keys()),
    };

    mutation.mutate(req);

    console.log({
      ...values,
      tech: Array.from(selectedTech.keys()),
    });
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <div className="text-2xl font-semibold">Add Project</div>
        <Link href={"/admin/data/projects"}>
          <Button>Back</Button>
        </Link>
      </div>
      <Form {...form}>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col space-y-4"
        >
          <FormField
            control={control}
            name={`name`}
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
            name={`slug`}
            render={({ field }) => (
              <FormItem className="flex-1">
                <FormLabel>Slug</FormLabel>
                <FormControl>
                  <Input placeholder="slug" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={control}
            name={`introduction`}
            render={({ field }) => (
              <FormItem className="flex-1">
                <FormLabel>Introduction</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="A short introduction about the project"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={control}
            name={`description`}
            render={({ field }) => (
              <FormItem className="flex-1">
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Input placeholder="Project description" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={control}
            name={`tags`}
            render={({ field }) => (
              <FormItem className="flex-1">
                <FormLabel>Tags</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Tags separated by a semicolon"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={control}
            name={`imageUrl`}
            render={({ field }) => (
              <FormItem className="flex-1">
                <FormLabel>Image</FormLabel>
                <FormControl>
                  <Input placeholder="image.png" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="flex gap-4">
            <div className="flex flex-col gap-2 w-1/2">
              <Label>Tech Stacks</Label>
              <Select
                onValueChange={(e) => {
                  const activeTech = data?.filter((x) => x.slug === e)[0];

                  if (!activeTech) return;

                  setSelectedTech((prev) => {
                    const next = new Map(prev);

                    next.set(activeTech.slug, {
                      name: activeTech.name,
                      slug: activeTech.slug,
                    });

                    return next;
                  });
                }}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a tech stack" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Techstacks</SelectLabel>
                    {isLoading && (
                      <SelectItem value="loading" disabled>
                        Loading
                      </SelectItem>
                    )}
                    {data &&
                      data.map((tech) => (
                        <SelectItem key={tech.slug} value={tech.slug}>
                          {tech.name}
                        </SelectItem>
                      ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
            <div className="w-1/2 flex flex-col gap-2">
              <Label>Selected Tech Stacks</Label>
              <div className="flex flex-col gap-2">
                {selectedTech.size > 0 &&
                  Array.from(selectedTech.values()).map((tech) => (
                    <div
                      key={tech.slug}
                      className="flex justify-between items-center"
                    >
                      <div>{tech.name}</div>
                      <Button
                        type="button"
                        onClick={() => {
                          setSelectedTech((prev) => {
                            const next = new Map(prev);

                            next.delete(tech.slug);

                            return next;
                          });
                        }}
                      >
                        Delete
                      </Button>
                    </div>
                  ))}
              </div>
            </div>
          </div>
          <Button type="submit">Add Project</Button>
        </form>
      </Form>
    </div>
  );
}
