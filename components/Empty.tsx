import { cn } from "@/lib/utils";

interface EmptyProps {
  message?: string;
}

// Empty component
export function Empty({ message = "暂无内容" }: EmptyProps) {
  return (
    <div className={cn("flex h-64 items-center justify-center text-gray-500 dark:text-gray-400 text-center")}>
      <div>
        <i className="fa-solid fa-film text-4xl mb-4 block"></i>
        <p>{message}</p>
      </div>
    </div>
  );
}