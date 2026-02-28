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
import { Certification, CertificationResponse } from "@/models/certification";
import {
  addCertification,
  getAllCertifications,
} from "@/services/certificationService";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { z } from "zod";

export default function AdminDataCertificationsPage() {
  const queryClient = useQueryClient();

  const FormSchema = z.object({
    name: z.string().min(1),
    title: z.string().min(1),
    description: z.string().min(1),
    year: z.string().min(1),
    link: z.string().min(1),
  });

  type FormSchemaValues = z.infer<typeof FormSchema>;

  const form = useForm<FormSchemaValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      name: "",
      title: "",
      description: "",
      year: "",
      link: "",
    },
  });

  const { control, handleSubmit, reset } = form;

  const { data, isLoading, isError, error } = useQuery<CertificationResponse[]>(
    {
      queryKey: ["getAllCertifications"],
      queryFn: getAllCertifications,
    }
  );

  const mutation = useMutation({
    mutationFn: (data: Certification) => addCertification(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getAllCertifications"] });
      reset();
    },
  });

  if (isLoading) return <div>Loading</div>;
  if (isError) return <div>{error.message}</div>;

  const onSubmit = (values: FormSchemaValues) => {
    mutation.mutate(values);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="text-2xl font-semibold">Certifications</div>
      <Form {...form}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={control}
            name={`name`}
            render={({ field }) => (
              <FormItem className="flex-1">
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input placeholder="Udemy" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={control}
            name={`title`}
            render={({ field }) => (
              <FormItem className="flex-1">
                <FormLabel>Title</FormLabel>
                <FormControl>
                  <Input placeholder="Complete React Course" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={control}
            name={`year`}
            render={({ field }) => (
              <FormItem className="flex-1">
                <FormLabel>Year</FormLabel>
                <FormControl>
                  <Input placeholder="2023" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={control}
            name={`link`}
            render={({ field }) => (
              <FormItem className="flex-1">
                <FormLabel>Link</FormLabel>
                <FormControl>
                  <Input placeholder="https://..." {...field} />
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
                  <Textarea
                    placeholder="A description of your certificate"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" className="w-full">
            Add Certificate
          </Button>
        </form>
      </Form>

      <div className="flex flex-col gap-2">
        {data &&
          data.map((certification, index) => (
            <div key={index}>{certification.name}</div>
          ))}
      </div>
    </div>
  );
}
