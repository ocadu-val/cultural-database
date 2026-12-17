import Image from "next/image";

function Funders() {
  return (
    <section className="space-y-6">
      <h2 className="text-4xl font-semibold text-center mb-6">Funded by</h2>
      <div className="mx-auto w-fit grid grid-cols-2 xl:grid-cols-4 gap-8 xl:gap-10">
        <div className="w-fit flex items-center gap-4">
          <Image src="/assets/partners/mitachs.svg" alt="Mitacs" width={240} height={240} />
        </div>
        <div className="w-fit flex items-center gap-4">
          <Image src="/assets/partners/synapsec.svg" alt="SynapseC" width={240} height={240} />
        </div>
        <div className="w-fit flex items-center gap-4">
          <Image src="/assets/partners/galeries_ontario.svg" alt="Galeries Ontario Galleries" width={240} height={240} />
        </div>
        <div className="w-fit flex items-center gap-4">
          <Image src="/assets/partners/icity.svg" alt="iCity" width={240} height={240} />
        </div>
      </div>
    </section>
  );
}

function Partners() {
  return (
    <section className="space-y-6">
      <h2 className="text-4xl font-semibold text-center mb-6">Partners</h2>
      <div className="mx-auto w-fit grid grid-cols-2 xl:grid-cols-4 gap-8 xl:gap-10">
        <div className="w-fit flex items-center gap-4">
          <Image src="/assets/partners/policy_hub.svg" alt="Policy Hub" width={240} height={240} />
        </div>
        <div className="w-fit flex items-center gap-4">
          <Image src="/assets/partners/synapsec.svg" alt="SynapseC" width={240} height={240} />
        </div>
        <div className="w-fit flex items-center gap-4">
          <Image src="/assets/partners/galeries_ontario.svg" alt="Galeries Ontario Galleries" width={240} height={240} />
        </div>
        <div className="w-fit flex items-center gap-4">
          <Image src="/assets/partners/taip.svg" alt="TAIP" width={240} height={240} />
        </div>
      </div>
    </section>
  );
}

export function PartnersSection() {
  return (
    <>
      <Funders />
      <Partners />
    </>
  );
}
