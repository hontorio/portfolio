'use client'
import { cn } from "@/lib/utils";
import { BackgroundGradientAnimation } from "./GradientBg";
import {GlobeDemo}  from "./GridGlobe";
import { useState } from "react";
import animationData from "@/data/confetti.json"
import Lottie from "lottie-react";
import { IoCopyOutline } from "react-icons/io5";
import MagicButton from "./MagicButton";

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "mx-auto grid max-w-7xl grid-cols-5 gap-4 md:grid-cols-6 lg:grid-cols-5 md:grid-row-7 lg:gap-8",
        className,
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  id,
  img,
  imgClassName,
  titleClassName,
  spareImg
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  icon?: React.ReactNode;
  id:number,
  img: string
  imgClassName: string ;
  titleClassName: string;
  spareImg: string;
}) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText("francispauloyinmiebi@gmail.com");
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };
    
    return ( 
    <div
        className={cn(
            "group/bento shadow-input row-span-1 flex flex-col justify-between space-y-4 relative transition duration-200 hover:shadow-xl dark:shadow-none border border-white/10 overflow-hidden rounded-3xl group/bento shadow-input",
            className,
        )}
        style={{
            //   add these two
            //   you can generate the color from here https://cssgradient.io/
            background: "rgba(12,12,12,100)",
            backgroundColor:
            "linear-gradient(90deg,rgba(12, 12, 12, 1) 0%, rgba(133, 124, 0, 1) 50%, rgba(222, 255, 253, 1) 100%)",
        }}
        >
            <div className={`${id === 6 && "flex justify-center"} h-full`}>
                <div className="w-full h-full absolute">
                    {img && (
                        <img
                            src={img}
                            alt={img}
                            className={cn(imgClassName, "object-cover object-center ")}
                        />
                    )}
                </div>
                <div className={`absolute right-0 -bottom-5 ${id === 5 && "w-full opacity-80"} `}>
                    {spareImg && (
                        <img
                            src={spareImg}
                            alt={spareImg}
                            //   width={220}
                            className="object-cover object-center w-full h-full"
                        />
                    )}
                </div>
                {id === 6 && (
                    <BackgroundGradientAnimation>
                        {/* <div className="absolute z-50 inset-0 items-center justify-center text-white font-bold px-4 pointer-events-none text-3xl text-center md:text-4xl lg:text-7xl background animation" /> */}
                    </BackgroundGradientAnimation>
                )}
                <div className={cn(
                    titleClassName,"group-hover/bento:translate-x-2 transition duration-200 relative md:h-full min-h-40 flex flex-col px-5 p-5 lg:p-10"
                )}>
                    <div className="font-sans text-lg lg:text-3xl max-w-120 font-bold z-10">
                        {title}
                    </div>
                    <div className="font-sans font-extralight md:max-w-32 md:text-xs lg:text-base text-sm text-[#C1C2D3] z-10">
                        {description}
                    </div>

                    {id == 2 && <GlobeDemo />}

                    {id == 3 && (
                        <div className="flex gap-1 lg:gap-5 w-fit absolute -right-3 lg:-right-2">
                        {/* tech stack lists */}
                            <div className="flex flex-col gap-3 md:gap-3 lg:gap-8">
                                {['JavaScript', 'React.js', 'TypeScript'].map((item, i) => (
                                <span
                                    key={item}
                                    className="lg:py-4 lg:px-3 py-2 px-3 text-xs lg:text-base opacity-50 
                                    lg:opacity-100 rounded-lg text-center bg-[#10132E]"
                                >
                                    {item}
                                </span>
                                ))}
                                <span className="lg:py-4 lg:px-3 py-4 px-3  rounded-lg text-center bg-[#10132E]"></span>
                            </div>
                            <div className="flex flex-col gap-3 md:gap-3 lg:gap-8">
                                <span className="lg:py-4 lg:px-3 py-4 px-3  rounded-lg text-center bg-[#10132E]"></span>
                                {['MongoDB','NodeJs', 'Git' ].map((item, i) => (
                                <span
                                    key={i}
                                    className="lg:py-4 lg:px-3 py-2 px-3 text-xs lg:text-base opacity-50 
                                    lg:opacity-100 rounded-lg text-center bg-[#10132E]"
                                >
                                    {item}
                                </span>
                            ))}
                            </div>
                        </div> 
                    )}

                    {id === 6 && (
                        <div className="mt-5 relative">
                            {/* button border magic from tailwind css buttons  */}
                            {/* add rounded-md h-8 md:h-8, remove rounded-full */}
                            {/* remove focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50 */}
                            {/* add handleCopy() for the copy the text */}
                            <div className={`absolute -bottom-5 right-0 ${copied ? "block" : "hidden"}`}
                            >
                                {/* <img src="/confetti.gif" alt="confetti" /> */}
                                <Lottie animationData={animationData}
                                loop
                                autoplay
                                style={{
                                    width: 400,
                                    height: 200,
                                    objectFit: "contain", // or "cover"
                                }} 
                                />
                            </div>

                            <MagicButton
                                title={copied ? "Email is Copied!" : "Copy my email address"}
                                icon={<IoCopyOutline />}
                                position="left"
                                handleClick={handleCopy}
                                otherClasses="!bg-[#161A31]"
                            />
                        </div>
                    )}
                </div>
                <div className="transition duration-200 group-hover/bento:translate-x-2 relative md:h-full min-h-40 flex flex-col px-5 p-5 lg:p-10">
                </div>
            </div>
    </div>
  );
};
