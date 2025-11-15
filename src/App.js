import React from "react";
import "./App.css";
import Articles from "./containers/articles/articles";
import CallToAction from "./containers/callToAction/callToAction";
import DualCalls from "./containers/dualCalls/dualCalls";
import Expertise from "./containers/expertise/expertise";
import Header from "./containers/header/header";
import Offices from "./containers/offices/offices";
import Services from "./containers/services/services";

export default () => (
  <div className="App">
    <Header />
    <CallToAction content={<FirstCallToAction />} />
    <Expertise />
    <CallToAction content={<SecondCallToAction />} />
    <Services />
    <CallToAction content={<ThirdCallToAction />} />
    <DualCalls />
    <Articles />
    <Offices />
  </div>
);

const FirstCallToAction = () => (
  <span>
    A design consultany and project managment group with sole purpose of
    <a
      style={{
        textDecoration: "underline",
        textDecorationColor: "#ffa400",
        textDecorationStyle: "double"
      }}
    >
      {" "}
      turning your dream{" "}
    </a>
    into reality.
  </span>
);
const SecondCallToAction = () => (
  <span>
    No matter the scale of you project, we will take it from
    <a
      style={{
        textDecoration: "underline",
        textDecorationColor: "turquoise",
        textDecorationStyle: "double"
      }}
    >
      {" "}
      conception to completion.
    </a>
  </span>
);
const ThirdCallToAction = () => (
  <span>
    We provide you with the flexiblity and a complete package
    <a
      style={{
        textDecoration: "underline",
        textDecorationColor: "#ffa400",
        textDecorationStyle: "double"
      }}
    >
      {" "}
      tailored to your needs.
    </a>
  </span>
);
