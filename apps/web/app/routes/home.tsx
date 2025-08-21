import type { Route } from "./+types/home";
import { AccessibilityCheck } from "../pages/AccessibilityCheck";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Accessibility Checker" },
    { name: "description", content: "Accessibility Checker!" },
  ];
}

export default function Home() {
  return <AccessibilityCheck />;
}
