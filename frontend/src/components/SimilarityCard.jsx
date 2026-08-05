export default function SimilarityCard() {
  return (
    <div className="bg-[#181818] rounded-2xl p-6 border border-gray-700">
      <h2 className="text-xl font-bold mb-4">Similar Molecules</h2>

      <div className="space-y-3">
        <p>Compound A-12 <span className="float-right">0.91</span></p>
        <p>Compound B-07 <span className="float-right">0.87</span></p>
        <p>Compound C-21 <span className="float-right">0.82</span></p>
      </div>
    </div>
  );
}