import { ReactNode } from "react";

export default function GradientSection({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-blue-100">
      <div className="relative">
        {children}
      </div>
    </section>
  );
}