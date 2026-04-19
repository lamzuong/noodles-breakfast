import { NoodleLogo } from "@/components/noodle-logo";
import { LoginForm } from "@/components/login-form";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-md rounded-2xl bg-white p-10 shadow-sm ring-1 ring-black/5">
        <div className="flex flex-col items-center">
          <NoodleLogo size={56} />
          <h1 className="mt-4 font-serif text-2xl font-bold text-dark">
            Noodles Breakfast
          </h1>
          <p className="mt-1 text-sm text-muted">Hệ thống quản trị</p>
        </div>

        <h2 className="mt-8 text-center font-serif text-xl font-bold text-dark">
          Đăng nhập quản trị
        </h2>

        <LoginForm />
      </div>
    </div>
  );
}
