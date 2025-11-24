import React,{useState,useEffect} from 'react'
import Container from "react-bootstrap/Container";
import Dropdown from "react-bootstrap/Dropdown";
import Form from "react-bootstrap/Form"
import Button from 'react-bootstrap/esm/Button';
import Spinner from "react-bootstrap/Spinner";
import Gallerie from './Gallerie';

export default function  LatestPhotos  (){
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [startDate, setStartDate] = useState("2023-10-01");
    const [endDate, setEndDate] = useState("2023-10-15");
  
    const fetchdata = async (start, end) => {
      setLoading(true);
      try {
        let url = `https://api.nasa.gov/planetary/apod?api_key=Zsv59foyVrapbCpInoyco7rnmPgDkw4bIaeutTdR&start_date=${start}&end_date=${end}`;
        let response = await fetch(url);
        const result = await response.json();
        
        if (result.error || (result.msg && result.code)) {
            // Basic API error handling
            console.error("API Error:", result);
            setData([]);
        } else if (Array.isArray(result)) {
          setData(result);
        } else {
          // Fallback if API returns single object
          setData([result]);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
  
    useEffect(() => {
      fetchdata(startDate, endDate);
    },[]);
  
    const handleSearch = (e) => {
      e.preventDefault();
      fetchdata(startDate, endDate);
    };
  
    return (
      <Container className="mt-4 pb-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="m-0">Captures</h2>
          
          <Dropdown autoClose="outside">
            <Dropdown.Toggle variant="outline-info" id="dropdown-basic">
              📅 Filter Date
            </Dropdown.Toggle>
  
            <Dropdown.Menu className="p-3 shadow-lg" style={{ minWidth: '300px', backgroundColor: '#16213e', border: '1px solid #2c3e50' }}>
              <Form onSubmit={handleSearch}>
                <Form.Group className="mb-3" controlId="formStartDate">
                  <Form.Label className="text-light">Start Date</Form.Label>
                  <Form.Control 
                    type="date" 
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    style={{ backgroundColor: '#0b0d17', color: 'white', border: '1px solid #2c3e50' }}
                  />
                </Form.Group>
  
                <Form.Group className="mb-3" controlId="formEndDate">
                  <Form.Label className="text-light">End Date</Form.Label>
                  <Form.Control 
                    type="date" 
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    style={{ backgroundColor: '#0b0d17', color: 'white', border: '1px solid #2c3e50' }}
                  />
                </Form.Group>
                
                <Button variant="info" type="submit" className="w-100">
                  Search Cosmos
                </Button>
              </Form>
            </Dropdown.Menu>
          </Dropdown>
        </div>
  
        {loading ? (
          <div className="text-center w-100 mt-5">
              <Spinner animation="grow" variant="info" />
              <p className="mt-3">Scanning Archives...</p>
          </div>
        ) : (
          <Gallerie data={data} />
        )}
      </Container>
    );
  };
