import { SignIn } from "@clerk/nextjs";
import LoginFormCustom from "./LoginFormCustom";

export type LoginType = "customLogin" | "clerkLogin";

export interface LoginComponentProps {
  loginType?: LoginType;
}

export const HandleLoginForm = ({
  loginType = "clerkLogin",
}: LoginComponentProps) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      {loginType === "clerkLogin" ? <SignIn /> : <LoginFormCustom />}
    </div>
  );
};
