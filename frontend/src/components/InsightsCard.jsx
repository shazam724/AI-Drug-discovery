export default function InsightsCard() {
  return (
    <div className="bg-[#181818] rounded-2xl p-6 border border-gray-700">
      <h2 className="text-xl font-bold mb-4">AI Insights</h2>

      <ul className="list-disc ml-5 space-y-2">
        <li>Good oral bioavailability profile</li>
        <li>Low risk of CYP3A4 inhibition</li>
        <li>Consider reducing rotatable bonds</li>
      </ul>
    </div>
  );
}