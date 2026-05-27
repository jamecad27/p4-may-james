"use client";
import { Image } from "@heroui/image";
import { useState } from "react";

export default function Home() {
  const [spinning, setSpinning] = useState(false);

  const spinButton = () => {
    setSpinning(true);
    setTimeout(() => setSpinning(false), 1500);
  };

  return (
    // <section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">
    //   <div className="inline-block max-w-xl text-center justify-center">
    //     <span className={title()}>Discount&nbsp;</span>
    //     <span className={title({ color: "violet" })}>Time Machine&nbsp;</span>
    //     <br />
    //     <span className={title()}>Wholesale</span>
    //     <div className={subtitle({ class: "mt-4" })}>
    //       A project template for YOU to make your own!
    //     </div>
    //   </div>

    //   <div className="flex gap-3">
    //     <ConfettiButton />

    //     <div className={spinning ? "animate-spin" : ""}>
    //       <Button radius="full" variant="ghost" onPress={spinButton}>
    //         Spin
    //       </Button>
    //     </div>
    //   </div>

    //   <div className="mt-8">
    //     <Snippet hideCopyButton hideSymbol variant="bordered">
    //       <span>
    //         Get started by editing <Code color="primary">app/page.tsx</Code>
    //       </span>
    //     </Snippet>
    //   </div>
    // </section>
    <div>
      <Image
        alt="image of the iconic lotr villain,black background"
        src="https://static.wikia.nocookie.net/lotr/images/9/90/Sauron-2.jpg/revision/latest?cb=20110508182634"
        width={100}
      />
      <Image
        alt="image of the iconic lotr villain,black background"
        src="https://upload.wikimedia.org/wikipedia/en/thumb/3/3a/Sauron.jpg/330px-Sauron.jpg"
        width={100}
      />
      <Image
        alt="image of the iconic lotr villain,black background"
        src="https://static.wikitide.net/deathbattlewiki/a/af/Portrait.sauron.png"
        width={100}
      />
      <p>
        &quot;i choose sauron bc hes the first villain that came to my
        head.&quot;
      </p>
    </div>
  );
}
