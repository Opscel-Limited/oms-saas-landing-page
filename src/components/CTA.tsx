import { ctaDetails } from "@/data/cta"
import { CtaPair } from "@/components/CtaButtons"
import ActivityFeed from "@/components/ActivityFeed"

const CTA: React.FC = () => {
    return (
        <section id="cta" className="mt-10 mb-5 lg:my-20">
            <div className="relative h-full w-full z-10 mx-auto py-12 sm:py-16 overflow-hidden rounded-3xl">
                <div className="rounded-3xl opacity-95 absolute inset-0 -z-10 h-full w-full bg-[#050a02] bg-[linear-gradient(to_right,#12170f_1px,transparent_1px),linear-gradient(to_bottom,#12170f_1px,transparent_1px)] bg-[size:6rem_4rem]">
                    <div className="rounded-3xl absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_600px_at_75%_50%,#1C1C02,transparent)]"></div>
                </div>

                <div className="grid gap-12 px-6 sm:px-10 lg:px-16 lg:grid-cols-[minmax(0,1fr)_380px] items-center">
                    <div className="text-white text-center lg:text-left">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl md:leading-tight font-semibold mb-4 max-w-2xl mx-auto lg:mx-0">{ctaDetails.heading}</h2>
                        <p className="mx-auto lg:mx-0 max-w-xl text-white/80">{ctaDetails.subheading}</p>

                        <CtaPair placement="final_cta" tone="dark" align="center-lg-start" className="mt-8" />

                        <p className="text-sm text-white/60 mt-6">
                            Questions? Email us at{" "}
                            <a href="mailto:hello@opscel.com" className="underline hover:text-white">
                                hello@opscel.com
                            </a>
                        </p>
                    </div>

                    <ActivityFeed className="mx-auto w-full max-w-[380px]" />
                </div>
            </div>
        </section>
    )
}

export default CTA
