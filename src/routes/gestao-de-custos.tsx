import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/service-page";
import { pageHead, services, servicePath } from "@/lib/site-content";

const service = services[0];

export const Route = createFileRoute("/gestao-de-custos")({
  head: () => pageHead(service.title, service.description, servicePath(service)),
  component: () => <ServicePage service={service} />,
});
