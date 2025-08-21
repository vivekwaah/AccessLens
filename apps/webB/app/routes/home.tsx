import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Accessibility Checker" },
    { name: "description", content: "Accessibility Checker!" },
  ];
}

export default function Home() {
  return <Welcome />;
}
