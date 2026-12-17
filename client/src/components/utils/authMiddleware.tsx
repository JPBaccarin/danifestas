import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export const PrivateRoute: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const router = useRouter();
  const [token, setToken] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setToken(token);
    setChecked(true);

    if (!token) {
      // Se não houver token, redirecione para a página de login
      const timerId = setTimeout(() => {
        router.replace("./login");
      }, 2000);

      // Limpe o timer ao desmontar o componente
      return () => clearTimeout(timerId);
    }
  }, [router]);

  return (
    <>
      {!checked ? null : token ? (
        children
      ) : (
        <div className="flex h-screen w-full items-center justify-center bg-background text-foreground">
          <h1 className="text-3xl "> Faça login para acessar esta página.</h1>
        </div>
      )}
    </>
  );
};
