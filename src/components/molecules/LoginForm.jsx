import  { useState } from "react";
import Button from "../atoms/Button";
import Input from "../atoms/Input";
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { validateEmail, isPasswordValid } from "@/utils/helpers";
import { useRouter } from 'next/navigation';

const LoginForm = () => {
    const router = useRouter();
    const { setUser } = useAuth();
  const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
  const [password, setPassword] = useState("");
  const [isError, setIsError] = useState({
    email: null,
    password: null,
    message: null,
  });


const handleSubmit = async (e) => {
  e.preventDefault();
  setIsError('');
  setLoading(true);

  const form = { email, password };
  const trimmedEmail = form.email.trim();
  const trimmedPassword = form.password.trim();

  if (trimmedEmail === '') {
    setIsError({ email: true, password: null, message: 'Email is required' });
    setLoading(false);
    return;
  }

  if (!validateEmail(trimmedEmail)) {
    setIsError({ email: true, password: null, message: 'Not a valid email' });
    setLoading(false);
    return;
  }

  if (trimmedPassword === '') {
    setIsError({ email: null, password: true, message: 'Password is required' });
    setLoading(false);
    return;
  }

  if (!isPasswordValid(trimmedPassword)) {
    setIsError({
      email: null,
      password: true,
      message: 'Password must contain a number, a letter, and be at least 8 characters',
    });
    setLoading(false);
    return;
  }

  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (!res.ok) {
      setIsError(data.message || 'Login failed');
      return;
    }

    setUser(data.user);
    router.push('/dashboard');
  } catch (err) {
    setIsError('Something went wrong. Please try again.');
  } finally {
    setLoading(false);
  }
};






  return (
    <div className="w-[467px] scale-[0.9] border border-[#a4a7b780] rounded-[8px] pt-[36px] px-[66px] pb-[38px] ">
      <p className="text-[#434854] text-[24px] font-[600] mb-[8px]">Login</p>
      <p className="text-[#737373] text-[16px] font-[400]">
        Kindly enter your details to log in
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-[32px] mt-[54px]">
        <Input
          placeholder="Email Address"
          height={48}
          className={`bg-white dark:bg-gray-900 ${isError.email ? "error" : ""}`}
          type="email"
          value={email}
          onChange={(e) =>
            isError.email
              ? setIsError({ ...isError, email: false })
              : setEmail(e.target.value)
          }
          message={isError.email && isError.message}
        />
        <Input
          height={48}
          placeholder="Password"
          className={`bg-white dark:bg-gray-900 ${isError.password ? "error" : ""}`}
          type="password"
          value={password}
          onChange={(e) =>
            isError.password
              ? setIsError({ ...isError, password: false })
              : setPassword(e.target.value)
          }
          message={isError.password && isError.message}
        />
        <Button type="submit bg-blue-600" Disabled={loading}>  {loading ? 'Logging in...' : 'Login'}</Button>
      </form>

      <p className="text-[14px] text-blue-600 text-center no-underline mt-[28px]">
        <span>
          <Link href=""> Forgot your password?</Link>
        </span>
      </p>

      <p className=" text-[12px] font-[400] text-center mt-[96px]">
        <span className="text-[#737373] dark:white text-[12px]">
          <Link href="" className='mr-[5px] underline underline-offset-2' >Privacy Policy</Link>
        </span>
        <span className="mx-1 text-[#b0b9c8] dark:white/70">and</span>
        <span className="text-[#737373] dark:white text-[12px]">
          <Link href="" className='ml-[5px] underline underline-offset-2'>Terms of services</Link>
        </span>
      </p>

    </div>
  );
};

export default LoginForm;