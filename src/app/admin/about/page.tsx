"use client";

import { About } from "@/models/about";
import { getAbout, updateAbout } from "@/services/aboutService";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { useFieldArray, useForm } from "react-hook-form";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { AboutFormSchema, AboutFormType } from "@/lib/schemas/aboutSchema";

export default function AdminAboutPage() {
  const { data, isLoading, isError, error } = useQuery<About[]>({
    queryKey: ["getAbout"],
    queryFn: getAbout,
  });

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (data: AboutFormType["items"]) => updateAbout(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getAbout"] });
      alert("success");
    },
  });

  const form = useForm<AboutFormType>({
    resolver: zodResolver(AboutFormSchema),
    defaultValues: {
      items: [],
    },
  });

  const { control, handleSubmit, reset } = form;

  const { fields } = useFieldArray({
    control,
    name: "items",
  });

  const onSubmit = (values: AboutFormType) => {
    mutation.mutate(values.items);
  };

  useEffect(() => {
    if (data) {
      reset({
        items: data.map((item) => ({
          order: item.order,
          text: item.text,
        })),
      });
    }
  }, [data, reset]);

  if (isLoading) return <div>Loading</div>;
  if (isError) return <div>{error.message}</div>;

  return (
    <Form {...form}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {fields.map((field, index) => (
          <FormField
            key={field.id}
            control={control}
            name={`items.${index}.text`}
            render={({ field: textField }) => (
              <FormItem>
                <FormLabel>Item {field.order}</FormLabel>
                <FormControl>
                  <Input {...textField} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        ))}

        <Button type="submit" disabled={!form.formState.isDirty}>
          Save
        </Button>
      </form>
    </Form>
  );
}
