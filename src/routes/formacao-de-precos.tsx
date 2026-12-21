import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/service-page";
import { pageHead, services, servicePath } from "@/lib/site-content";

const service = services[1];

export const Route = createFileRoute("/formacao-de-precos")({
  head: () => pageHead(service.title, service.description, servicePath(service)),
  component: () => <ServicePage service={service} />,
});
