"use client";
import React from "react";
import Link from "next/link";
import Wrapper from "@/layouts/wrapper";
import HeaderEleven from "@/layouts/headers/header-eleven";
import FooterTwo from "@/layouts/footers/footer-two";

const BookPage = ({ url }: { url: string | null }) => (
  <Wrapper>
    <HeaderEleven transparent={true} />
    <main style={{ background: "#fff", paddingTop: 120, paddingBottom: 60 }}>
      <div className="container">
        <h1 className="text-center" style={{ color: "#111" }}>Book a Meeting</h1>
        {url ? (
          <iframe
            src={url}
            title="Book a meeting with biztalbox"
            style={{ width: "100%", height: 900, border: 0 }}
          />
        ) : (
          <p className="text-center" style={{ color: "#111" }}>
            Online booking is unavailable right now. Please <Link href="/contact">contact us</Link>.
          </p>
        )}
      </div>
    </main>
    <FooterTwo />
  </Wrapper>
);

export default BookPage;
