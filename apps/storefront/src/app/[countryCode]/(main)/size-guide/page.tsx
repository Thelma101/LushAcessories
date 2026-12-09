import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Size Guide",
  description: "Ring and bracelet sizing for Lush Accessories.",
}

const ringRows = [
  { size: "6", diameter: "16.5 mm", circumference: "52 mm" },
  { size: "7", diameter: "17.3 mm", circumference: "54 mm" },
  { size: "8", diameter: "18.2 mm", circumference: "57 mm" },
  { size: "Adjustable", diameter: "—", circumference: "Fits most" },
]

export default function SizeGuidePage() {
  return (
    <div className="content-container py-16">
      <p className="text-xs tracking-[0.25em] uppercase text-[#C4A574]">Fit</p>
      <h1 className="mt-2 font-display text-4xl text-[#1A1612]">Size guide</h1>
      <p className="mt-3 max-w-2xl text-[#1A1612]/65">
        Most Lush pieces are one-size or adjustable. For rings, use the chart
        below — or visit 13, Oyatogun to try before you buy.
      </p>

      <div className="mt-12 overflow-x-auto border border-[#1A1612]/10">
        <table className="w-full min-w-[480px] text-left text-sm">
          <thead className="bg-[#1A1612] text-[#F7F3EC]">
            <tr>
              <th className="px-4 py-3 font-medium">Ring size</th>
              <th className="px-4 py-3 font-medium">Inner diameter</th>
              <th className="px-4 py-3 font-medium">Circumference</th>
            </tr>
          </thead>
          <tbody>
            {ringRows.map((row) => (
              <tr key={row.size} className="border-t border-[#1A1612]/10">
                <td className="px-4 py-3">{row.size}</td>
                <td className="px-4 py-3">{row.diameter}</td>
                <td className="px-4 py-3">{row.circumference}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-10 grid gap-6 small:grid-cols-2">
        <div className="border border-[#1A1612]/10 bg-white/50 p-6">
          <h2 className="font-display text-2xl">Bracelets &amp; cuffs</h2>
          <p className="mt-2 text-sm text-[#1A1612]/65">
            Open cuffs are designed as one size with gentle flex. If you prefer
            a tighter fit, message us on WhatsApp with a wrist measurement.
          </p>
        </div>
        <div className="border border-[#1A1612]/10 bg-white/50 p-6">
          <h2 className="font-display text-2xl">Earrings &amp; necklaces</h2>
          <p className="mt-2 text-sm text-[#1A1612]/65">
            Earrings are one size. Necklace lengths are listed on each product
            page — cascade styles sit closer to the collarbone.
          </p>
        </div>
      </div>
    </div>
  )
}
