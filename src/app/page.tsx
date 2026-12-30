import { redirect } from "next/navigation"

export default function Home() {
  redirect("/dashboard") //redirect- used to navigate users to another route
}
