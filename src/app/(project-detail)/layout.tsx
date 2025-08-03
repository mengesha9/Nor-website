"use client";

import Navbar from "@/components/Navbar";
import HomeButton from "@/shared/HomeButton";
import Head from "next/head";
import React, { ReactNode } from "react";

const ProjectDetailLayout = ({ children }: { children: ReactNode }) => {
  return (
    <>
      <Head>
        <meta
          name="keywords"
          content="NOR projects, software development, web applications, mobile apps, digital solutions"
        />
        <meta
          property="og:site_name"
          content="NOR - Think It. We Build It. Digital solutions that matter."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="NOR Project Details - Digital Solutions That Matter"
        />
        <meta
          property="og:description"
          content="Explore our bold projects where we turned imagination into reality. From The Villalist to Afro Chat, see how NOR builds digital experiences that matter."
        />
        <meta property="og:url" content="https://nortech.dev" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="NOR Project Details - Digital Solutions That Matter"
        />
        <meta
          name="twitter:description"
          content="Explore our bold projects where we turned imagination into reality. From The Villalist to Afro Chat, see how NOR builds digital experiences that matter."
        />
      </Head>
      <div className="ProjectDetailPage">
        <Navbar whiteBackground={true} />
        <div className="ListingDetailPage__content">{children}</div>
      </div>
    </>
  );
};

export default ProjectDetailLayout; 