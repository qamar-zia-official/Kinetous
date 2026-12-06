import Copy from "./components/copy";
import CTA from "./components/cta";

export default function home() {
  return (
    <header className="margin-auto h-screen flex justify-center items-center">
      {/*Copy*/}
      <div className="grid grid-cols-2 gap-2 max-w-300 w-full">
        <div className="flex flex-col gap-4">
          <Copy />
          {/*CTA*/}
          <div>
            <CTA />
          </div>
          <p className="text-sm text-gray-700 italic">
            Founder of Kinetous.com · Building automation for e-commerce
            operations
          </p>
        </div>
      </div>
    </header>
  );
}
