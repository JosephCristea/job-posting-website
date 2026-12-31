import Link from "next/link";
import { buttonVariants } from "../ui/button"
import { Button } from "@base-ui/react";


export function Navbar() {
  return (
    <nav className="w-full py-5 flex items-center justify-between">
      <div className="flex items-center gap-8">
        <Link href='/'>
          <h1 className="text-3xl font-bold">
            Job<span className="text-violet-600">Posting</span>
          </h1>
        </Link>

        <div className="flex items-center gap-2">
          <Link href="/postings" className={buttonVariants({ variant: "ghost"})}>
            <h1>Postings</h1>
          </Link>
          <Link href="/postings" className={buttonVariants({ variant: "ghost"})}>
            <h1>Add a job posting</h1>
          </Link>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Link className={buttonVariants()} href="/auth/sign-up">
          Sign up
        </Link>
        <Link className={buttonVariants({ variant: "secondary" })} href="/auth/log-in">
          Log in
        </Link>

      </div>
    </nav>
  );
}