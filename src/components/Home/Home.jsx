import Header from "../Header/Header";
import HeroBanner from "../HeroBanner/HeroBanner";
import Container from "@mui/material/Container";

function Home() {
  return (
    <section style={{ position: "relative", paddingBottom: "100px" }}>
      <Container maxWidth="lg" style={{ zIndex: 1, position: "relative" }}>
        <Header />
        <HeroBanner />
      </Container>
      <div
        style={{
          background: `linear-gradient(90deg,rgba(27, 95, 122, 1) 0%, rgba(160, 96, 209, 1) 49%, rgba(194, 126, 109, 1) 100%)`,
          position: "absolute",
          top: -10,
          bottom: 0,
          left: 0,
          width: "100%",
          height: 600,
          transform: `skewY(-12deg)`,
          transformOrigin: "12.8px 558.344px",
        }}
      />
    </section>
  );
}

export default Home;
