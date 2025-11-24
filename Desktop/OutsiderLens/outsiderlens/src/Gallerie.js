import React ,{useState} from 'react'
import Container from "react-bootstrap/Container";
import Spinner from "react-bootstrap/Spinner";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Image from "react-bootstrap/Image";
import {Link} from "react-router-dom";

export default function Gallerie ({ data }){
    const [hoveringon, sethoveringon] = useState("");
  
    return (

      <Container className="mt-4 pb-5">
        <Row>
          {data && data.length > 0 ? (
            data.map((d, index) => (
                
                <Col
                className="position-relative justify-content-center mb-4"
                onMouseEnter={() => sethoveringon(d.title)}
                onMouseLeave={() => sethoveringon("")}
                key={index}
                xs={12}
                md={6}
                lg={4}
              >
                <Link to={`/image/${d.date}`} className="text-decoration-none">
                <div className="img-hover-container h-100">
                  {d.media_type === "image" ? (
                    <Image src={d.url} thumbnail style={{ width: '100%', height: '300px', objectFit: 'cover', borderColor: '#2c3e50', backgroundColor: '#0b0d17' }} />
                  ) : (
                     <div style={{ width: '100%', height: '300px', background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #2c3e50', borderRadius: '4px' }}>
                       <span className="text-muted">Video Content</span>
                     </div>
                  )}
                  
                  {hoveringon === d.title && (
                    <div style={{
                      position: 'absolute', 
                      bottom: '10px', 
                      left: '15px',
                      right: '15px',
                      background: 'rgba(11, 13, 23, 0.9)', 
                      color: '#D0D6F9', 
                      padding: '10px',
                      borderRadius: '4px',
                      border: '1px solid #D0D6F9',
                      textAlign: 'center',
                      pointerEvents: 'none'
                    }}>
                      <strong>{d.title}</strong>
                      <br/>
                      <small className="text-white">{d.date}</small>
                    </div>
                  )}
                </div>
              </Link>
              </Col>

            ))
          ) : (
            <div className="text-center w-100 mt-5">
               <Spinner animation="grow" variant="info" />
               <p className="mt-3">Loading Archive...</p>
            </div>
          )}
        </Row>
      </Container>
    );
  };
  
