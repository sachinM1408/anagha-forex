export default function CompanyName({
  dark = false,
  size = "text-3xl",
}) {
  return (
    <span className={`${size} font-bold`}>
      <span className={dark ? "text-slate-900" : "text-white"}>
        Anagha
      </span>{" "}
      <span className="text-yellow-400">
        Forex
      </span>
    </span>
  );
}