import { InstructData } from "../../constants/InstructData";
import RegForm from "./RegForm";

const Registration = () => {
     
  return (
   <>
    <RegForm/>
    <section className="max-w-[800px] mx-auto p-6">
      <pre className="whitespace-pre-wrap text-black/90 leading-relaxed font-display">
        {InstructData}
      </pre>
    </section>
   </>
  );
};

export default Registration;
