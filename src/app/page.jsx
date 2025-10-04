import Image from "next/image";
import { Hero }   from "@/components/Hero";
import { Categories }  from "@/components/Categories";
import { CartSection } from "@/components/CartSection";
import  Navbar   from "@/components/header-footer/navbar";
import { StorySection } from "@/components/StorySection";
import { SellSection } from "@/components/SellSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { SubmitSection } from "@/components/SubmitSection";
import { FollowSection } from "@/components/FollowSection";
import { Footer } from "@/components/header-footer/footer";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Navbar />
      <Hero />
      {/* <Categories /> */}
      <StorySection />
      <CartSection />
      <SellSection />
      <TestimonialsSection />
      <SubmitSection />
      <FollowSection />
      <Footer />
    </div>
  );
}
