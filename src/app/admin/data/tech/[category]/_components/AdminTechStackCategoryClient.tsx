"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { TechStack, TechStackResponse } from "@/models/techStack";
import {
  addTechStack,
  getTechStacksByCategory,
} from "@/services/techStackService";

export default function AdminTechStackCategoryClient({
  category,
}: {
  category: string;
}) {
  const queryClient = useQueryClient();

  const { data, isLoading, isError, error } = useQuery<TechStackResponse[]>({
    queryKey: ["getTechStacksByCategory"],
    queryFn: () => getTechStacksByCategory(category),
  });

  const FormSchema = z.object({
    name: z.string().min(1),
    slug: z.string().min(1),
    icon: z.instanceof(File).refine((file) => file.type === "image/svg+xml", {
      message: "Only SVGs files are allowed",
    }),
  });

  type TechStackFormValues = z.infer<typeof FormSchema>;

  const form = useForm<TechStackFormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      name: "",
      slug: "",
      icon: undefined,
    },
  });

  const { control, handleSubmit, reset, setValue } = form;

  const mutation = useMutation({
    mutationFn: (data: TechStack) => addTechStack(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getTechStacksByCategory"] });
      reset();
      alert("success");
    },
  });

  const onSubmit = async (values: TechStackFormValues) => {
    const { icon } = values;

    if (icon.type !== "image/svg+xml") return;

    const svgText = await icon.text();

    const req: TechStack = {
      name: values.name,
      slug: values.slug,
      categoryId: category,
      icon: svgText,
    };

    mutation.mutate(req);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <div className="text-2xl font-semibold">{`Add ${category}`}</div>
        <Link href={"/admin/data/tech"}>
          <Button>Back</Button>
        </Link>
      </div>
      <Form {...form}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="flex gap-2">
            <FormField
              control={control}
              name={`name`}
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Typescript" {...field} />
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
                    <Input placeholder="typescript" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={control}
              name={`icon`}
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormLabel>Slug</FormLabel>
                  <FormControl>
                    <Input
                      type="file"
                      accept=".svg"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        field.onChange(file);
                      }}
                    />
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
            Add
          </Button>
        </form>
      </Form>

      {isLoading && <div>Loading</div>}
      {isError && <div>{error.message}</div>}

      {data &&
        data.map((tech, index) => (
          <div key={index} className="flex gap-2">
            <div>{tech.name}</div>
            <div>
              <span
                style={{
                  width: "24px",
                  height: "24px",
                  display: "inline-block",
                }}
                dangerouslySetInnerHTML={{ __html: tech.icon }}
              />
            </div>
          </div>
        ))}
    </div>
  );
}
