import React,{useState,useEffect} from 'react'
import Container from "react-bootstrap/Container";
import Button from 'react-bootstrap/esm/Button';
import Spinner from "react-bootstrap/Spinner";
import Badge from "react-bootstrap/Badge";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Image from "react-bootstrap/Image";
import {useParams,Link} from "react-router-dom";

export default function ImageDetail  () {
    const { date } = useParams();
    const [details, setDetails] = useState(null);
    const [loading, setLoading] = useState(true);
  
    useEffect(() => {
      const fetchDetails = async () => {
        try {
          const response = await fetch(
            `https://api.nasa.gov/planetary/apod?api_key=Zsv59foyVrapbCpInoyco7rnmPgDkw4bIaeutTdR&date=${date}`
          );
          const data = await response.json();
          setDetails(data);
        } catch (error) {
          console.error("Error fetching details:", error);
        } finally {
          setLoading(false);
        }
      };
      fetchDetails();
    }, [date]);
  
    if (loading) {
      return (
        <Container className="text-center mt-5 pt-5">
          <Spinner animation="border" variant="info" style={{ width: '3rem', height: '3rem' }} />
          <h3 className="mt-3 fw-light">Retrieving Data...</h3>
        </Container>
      );
    }
  
    if (!details) {
      return (
        <Container className="text-center mt-5">
          <h3>Image not found.</h3>
          <Link to="/latest"><Button variant="outline-light">Return to Archive</Button></Link>
        </Container>
      );
    }
  
    return (
      <Container className="py-5">
        <Link to="/latest" className="text-decoration-none mb-4 d-inline-block">
          <Button variant="outline-secondary">← Back to Archive</Button>
        </Link>
        
        <Row className="justify-content-center">
          <Col lg={10}>
            <div className="bg-dark p-1 rounded shadow-lg border border-secondary">
              {details.media_type === "video" ? (
                <div className="ratio ratio-16x9">
                  <iframe src={details.url} title="NASA Video" allowFullScreen></iframe>
                </div>
              ) : (
                <Image src={details.hdurl || details.url} fluid className="w-100 rounded" alt={details.title} />
              )}
            </div>
            
            <div className="mt-4">
              <h1 className="display-5 fw-bold text-info">{details.title}</h1>
              <div className="mb-3">
                <Badge bg="secondary" className="me-2">{details.date}</Badge>
                {details.copyright && <Badge bg="dark" className="border">© {details.copyright}</Badge>}
              </div>
              <p className="lead" style={{ lineHeight: '1.8', textAlign: 'justify', color: '#e0e0e0' }}>
                {details.explanation}
              </p>
              {details.hdurl && (
                <Button href={details.hdurl} target="_blank" variant="info" className="mt-2">
                  View Full Resolution
                </Button>
              )}
            </div>
          </Col>
        </Row>
      </Container>
    );
  };