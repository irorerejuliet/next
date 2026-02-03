import Image from "next/image";
import { creditSteps} from "../components/constant/creditSteps"

const AllCreditScore = () => {
  return (
    <section className="flex flex-col md:flex-row items-start gap-8 p-8 md:p-16 bg-white">
      {/* Left side */}
      <div className="flex-1">
        <h2 className="text-5xl text-black md:text-5xl font-extrabold mb-6">
          All credit <br />
          scores welcome
        </h2>
        <p className="mb-6 text-black">
          A credit score isn&apos;t your whole story. Link a bank account to
          show real-time money habits and if you&apos;re ready for credit.
        </p>
        <button className="bg-yellow-400 text-black font-semibold px-6 py-3 rounded-lg hover:bg-yellow-500 transition">
          GET STARTED
        </button>
        <p className="mt-4 text-xs text-gray-500 font-medium">
          Tilt Line of Credit issued by FinWise Bank.
        </p>
      </div>

      {/* Right side */}
      <div className="flex-1 flex flex-col gap-6">
        {creditSteps.map((step, index) => (
          <div
            key={index}
            className="flex items-center gap-4 bg-[#F7F5EF] p-6 rounded-xl shadow-sm"
          >
            {/* Step info */}
            <div className="text-black">
              <button className="text-xs font-bold rounded-full text-white bg-black py-1 px-3 mb-1">
                STEP {step.step}
              </button>
              <h3 className="font-semibold  text-lg mb-1 font-gtamerica">{step.title}</h3>
              <p className="text-[#939495] text-sm">{step.description}</p>
            </div>
            <div className="text-3xl">
              <Image src={step.image} alt="" width={200} height={200} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AllCreditScore;
