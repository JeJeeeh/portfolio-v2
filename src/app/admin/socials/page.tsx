"use client";

import {
  SocialLinkFormSchema,
  SocialLinkFormType,
} from "@/lib/schemas/socialLinkSchema";
import { SocialLink } from "@/models/socialLink";
import {
  getSocialLinks,
  updateSocialLinks,
} from "@/services/socialLinkService";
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
import { Switch } from "@/components/ui/switch";

export default function AdminSocialsPage() {
  const { data, isLoading, isError, error } = useQuery<SocialLink[]>({
    queryKey: ["getSocialLinks"],
    queryFn: getSocialLinks,
  });

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (data: SocialLinkFormType["links"]) => updateSocialLinks(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getSocialLinks"] });
      alert("success");
    },
  });

  const form = useForm<SocialLinkFormType>({
    resolver: zodResolver(SocialLinkFormSchema),
    defaultValues: {
      links: [],
    },
  });

  const { control, handleSubmit, reset } = form;

  const { fields } = useFieldArray({
    control,
    name: "links",
  });

  const onSubmit = (values: SocialLinkFormType) => {
    mutation.mutate(values.links);
  };

  useEffect(() => {
    if (data) {
      reset({
        links: data.map((item) => ({
          name: item.name,
          url: item.url,
          enabled: item.enabled,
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
          <div key={field.id} className="flex flex-col gap-2">
            <div className="text-xl font-semibold">{field.name}</div>
            <div className="flex items-start gap-4 rounded-lg border p-4">
              {/* URL */}
              <FormField
                control={control}
                name={`links.${index}.url`}
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormLabel>URL</FormLabel>
                    <FormControl>
                      <Input placeholder="https://..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Enabled */}
              <FormField
                control={control}
                name={`links.${index}.enabled`}
                render={({ field }) => (
                  <FormItem className="flex flex-col justify-end">
                    <FormLabel>Enabled</FormLabel>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>
          </div>
        ))}

        <Button type="submit" disabled={!form.formState.isDirty}>
          Save
        </Button>
      </form>
    </Form>
  );
}
