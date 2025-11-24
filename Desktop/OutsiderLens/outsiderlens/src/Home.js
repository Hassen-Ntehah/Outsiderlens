import React, { useState, useEffect } from "react";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Image from "react-bootstrap/Image";
import Spinner from "react-bootstrap/Spinner";
import Card from "react-bootstrap/Card";
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/esm/Button";
import { Link } from "react-router-dom";
import brands from "./brands.webp";
export default function Home() {
  const [dailyPic, setDailyPic] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDaily = async () => {
      try {
        const response = await fetch(
          "https://api.nasa.gov/planetary/apod?api_key=Zsv59foyVrapbCpInoyco7rnmPgDkw4bIaeutTdR"
        );
        const data = await response.json();
        setDailyPic(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching daily pic:", error);
        setLoading(false);
      }
    };
    fetchDaily();
  }, []);

  return (
    <div className="text-light">
      <div
        className="p-5 d-flex justify-content-center  align-items-center vh-100"
        style={{
          backgroundImage: "linear-gradient(to bottom, #1a1a2e, #0b0d17)",
          borderBottom: 1,
        }}
      >
        <Container className="d-flex flex-column justify-content-center align-items-center">
          <h1 className="display-4 fw-bold">Outsider Lens</h1>
          <p
            className="lead text-white-50 mx-auto"
            style={{ maxWidth: "800px" }}
          >
            Embark on a daily journey through the cosmos with NASA's Astronomy
            Picture of the Day. From the swirling storms of Jupiter to the birth
            of distant stars, witness the breathtaking beauty and scientific
            wonder of our universe captured by humanity's most powerful
            telescopes.
          </p>
          <div className="d-flex justify-content-center gap-3 mt-4">
            <Link to="/latest">
              <Button variant="outline-info" size="lg">
                Enter Archive
              </Button>
            </Link>
            <Button
              variant="dark"
              size="lg"
              href="https://www.nasa.gov/"
              target="_blank"
            >
              Visit NASA
            </Button>
          </div>
        </Container>
      </div>
      <Container className="py-5">
        <Row className="justify-content-center">
          <h1 className="pic-of-the-day">Astronomy Picture of the Day</h1>

          <Col md={10} lg={8}>
            <Card
              className="bg-secondary text-white border-0 shadow-lg"
              style={{ backgroundColor: "#16213e" }}
            >
              <Card.Body
                className="text-center"
                style={{ backgroundColor: "#1a1a2e" }}
              >
                {loading ? (
                  <div className="py-5">
                    <Spinner animation="border" variant="info" />
                    <p className="mt-2">Contacting Satellites...</p>
                  </div>
                ) : dailyPic ? (
                  <>
                    {dailyPic.media_type === "video" ? (
                      <div className="ratio ratio-16x9 mb-3">
                        <iframe
                          src={dailyPic.url}
                          title="NASA Video"
                          allowFullScreen
                        ></iframe>
                      </div>
                    ) : (
                      <Image
                        src={dailyPic.url}
                        alt={dailyPic.title}
                        fluid
                        rounded
                        className="mb-3"
                      />
                    )}
                    <Card.Title className="mt-3 text-white">
                      {dailyPic.title}
                    </Card.Title>
                    <Card.Text
                      className="text-white-50"
                      style={{ textAlign: "justify" }}
                    >
                      {dailyPic.explanation}
                    </Card.Text>
                    <small className="text-muted">Date: {dailyPic.date}</small>
                  </>
                ) : (
                  <p>Failed to load today's image.</p>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
      <Container className="d-flex flex-column justify-content-center align-items-center p-5 " style={{borderReduis:'1em',backgroundColor:"#242a4b"}}>
        <Row className="text-cent">
            <h4>Powered by</h4></Row>
        <Row >
          <Image height={110} src={brands} />
        </Row>
      </Container>

      
      <Container>

        <Row>
            <Col><Image/></Col>
            <Col></Col>
        </Row>
        <Row></Row>
      </Container>
     
    </div>
  );
}
