import Footer from "../components/Footer";

export default function Donate() {
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert("Copied: " + text); 
  };

  return (
    <div>
      <div className="w-full bg-[#F4F6F3] flex justify-center items-center py-30 pb-45 px-10 relative">
        <section className="max-w-[1400px] w-full flex justify-between gap-15">
          

          <div className="flex flex-col justify-center max-w-[700px] w-full">
            <h1 className="montserrat text-[22px] sm:text-[28px] font-bold text-[#2E7D32] mb-6">
              Your donations brings hope.
            </h1>
            <img
              className="w-full h-auto mb-6 object-cover"
              src="/images/donatepage_hero.png"
              alt="Donations bringing hope"
            />
            <p className="lato text-[15px] sm:text-[19px] font-normal leading-[1.6] tracking-[0.02em] text-[#004428]">
              Every donation helps children with disabilities live with dignity, 
              opportunity, and love. Together, we can build a more inclusive future.
            </p>
          </div>

          <div className="bg-white flex flex-col justify-center shadow-md rounded-xl p-6 sm:p-8 max-w-[600px] w-full">
            <h2 className="montserrat text-[18px] sm:text-[22px] font-bold text-[#004428] mb-6">
              Donation Details
            </h2>

            <div className="mb-6">
              <div className="flex items-center gap-3 py-4 mb-2">
                <img src="/images/bank_logo.png" className="w-auto h-[28px]"/>
                <h3 className="montserrat text-[16px] font-medium tracking-[0.05em] text-[#004428]">
                  Bank Details
                </h3>
              </div>
              <div className="flex flex-col gap-4 montserrat">
                <div
                  onClick={() => copyToClipboard("Metrobank Dolores Branch")}
                  className="border rounded-lg p-4 cursor-pointer hover:bg-[#F4F6F3] transition border-1.7 border-[rgba(0,0,0,0.2)]"
                >
                  <p className="font-semibold mb-1">Bank:</p>
                  <p className="tracking-[0.05em] text-[14px]">Metrobank Dolores Branch</p>
                </div>
                <div
                  onClick={() =>
                    copyToClipboard("Inocencio Magtoto Memorial Foundation, Inc.")
                  }
                  className="border rounded-lg p-4 cursor-pointer hover:bg-[#F4F6F3] transition border-1.7 border-[rgba(0,0,0,0.2)]"
                >
                  <p className="font-semibold mb-1">Account Name:</p>
                  <p className="tracking-[0.05em] text-[14px]">Inocencio Magtoto Memorial Foundation, Inc.</p>
                </div>
                <div
                  onClick={() => copyToClipboard("2963296063895")}
                  className="border rounded-lg p-4 cursor-pointer hover:bg-[#F4F6F3] transition border-1.7 border-[rgba(0,0,0,0.2)]"
                >
                  <p className="font-semibold mb-1">Account No:</p>
                  <p className="tracking-[0.05em] text-[14px]">2963296063895</p>
                </div>
              </div>
            </div>

            <div className="montserrat">
              <div className="flex items-center gap-3 py-4 mb-2">
                <img src="/images/gcash_logo.png" className="w-auto h-[28px]"/>
                <h3 className="montserrat text-[16px] font-medium tracking-[0.05em] text-[#004428]">
                  Gcash
                </h3>
              </div>
              <div
                onClick={() => copyToClipboard("0921-281-6420")}
                className="border rounded-lg p-4 cursor-pointer hover:bg-[#F4F6F3] transition border-1.7 border-[rgba(0,0,0,0.2)]"
              >
                <p className="font-semibold mb-1">Number:</p>
                <p className="tracking-[0.05em] text-[14px]">0921-281-6420</p>
              </div>
            </div>
          </div>

        </section>
      </div>

      <Footer/>
    </div>
  );
}
