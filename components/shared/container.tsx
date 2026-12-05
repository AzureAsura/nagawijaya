import clsx from "clsx";

export default function Container({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={clsx("w-full px-[5vw] lg:px-[3.15vw]", className)}
      {...props}
    />
  );
}
