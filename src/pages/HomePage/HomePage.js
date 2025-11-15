import React from "react";
import Banner from "../../components/shared/Banner/Banner";
import Biography from "../../components/shared/Biography/Biography";
import Awards from "../../components/shared/Awards/Awards";
import Books from "../../components/Books/Books";
import YoutubeBanner from "../../components/shared/YoutubeBanner/YoutubeBanner";
import MoreYouTube from "../../components/shared/MoreYt/MoreYouTube";
import AudiobookBanner from "../../components/shared/AudioBook/AudiobookBanner";
import FirstToKnow from "../../components/shared/FirstToKnow/FirstToKnow";
import Footer from "../../components/shared/Footer/Footer";
import Header from "../../components/shared/Header/Header";

const HomePage = () => {
  return (
    <div>
      <Header />
      <Banner />
      <Biography />
      <Awards />
      <Books />
      <YoutubeBanner />
      <MoreYouTube />
      <AudiobookBanner />
      <FirstToKnow />
      <Footer />
    </div>
  );
};

export default HomePage;
