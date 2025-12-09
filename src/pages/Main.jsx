import React from "react";
import Tooltip from "../components/Tooltip";
import Timeline from "../components/Timeline";
import timeline from "../data/timeline";
import Starfield from "../components/Starfield";
import Gallery from "../components/Gallery";
import gallery from '../data/gallery'

const Main = () => {
  return (
    <>
      <section className="sticky top-0 h-screen flex flex-col justify-center items-center">
        <h1 className="title">Imagining a future AGI</h1>
        <p className="paragraph relative z-10 mx-auto mt-4 max-w-xl text-center">
          Large companies and the media are always talking about how they're
          going to create this incredible general artificial intelligence, but
          what would it mean for us if they actually created it? This Project
          theorizes about how society and our thoughts would change if an{" "}
          <Tooltip content="There's lots of hype marketing around various versions of more and more advance AI, so for our purposes, AGI is simply an umbrella term for AI with human-level intelligence">
            <span className="paragraph-accent cursor-pointer">AGI</span>
          </Tooltip>{" "}
          was actually invented using a theoretical AGI named Ophion (Named by
          ChatGPT for poetic purposes).
        </p>
      </section>
      <section className="sticky w-screen flex flex-col items-center bg-(--bg-color) rounded-4xl py-8 pt-16">
        <h1 className="title">The theoretical timeline</h1>
        <Starfield />
        <div>
          <Timeline items={timeline} />
        </div>
      </section>
      <section className="sticky w-screen h-screen flex flex-col items-center bg-(--bg-alt-color) rounded-4xl py-8 pt-16">
        <h1 className="title">The future post AGI - and capitalism</h1>
        <div className="w-full h-full relative">
          <Gallery gallery={gallery}/>
        </div>
      </section>
    </>
  );
};

export default Main;
