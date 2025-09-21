

import React from 'react';

class FilmsItemsRow extends React.Component{
    render(){
      return(
        <li>
          <span>{this.props.url}</span>
        </li>
      )
    }
}

class StarWars extends React.Component{
  constructor(){
    super()
    this.state = {
      loadedCharacter: false,
      name: null,
      height: null,
      homeworld: null,
      affiliations: [],
      image: null,
      loading: false,
      error: null,
    }
  }

  getNewCharacter(){
   
    const randomNumber = Math.floor(Math.random() * 88) + 1;
    
    
    const url = `https://akabab.github.io/starwars-api/api/id/${randomNumber}.json`;
    
    this.setState({ loading: true, error: null });
    
    fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    })
    .then(data => {
      this.setState({
        name: data.name || 'Unknown',
        height: data.height || 'Unknown',
        homeworld: data.homeworld || 'Unknown',
        affiliations: data.affiliations || [],
        image: data.image || '',
        loadedCharacter: true,
        loading: false,
        error: null,
      });
    })
    .catch(error => {
      console.error('Error fetching character:', error);
      this.setState({
        loading: false,
        error: 'Failed to load character. Please try again.',
        loadedCharacter: false,
      });
    });
  }

  componentDidMount() {
    
    this.getNewCharacter();
  }

  render(){
    const movie = this.state.affiliations.map((affiliation, i) => {
      return <FilmsItemsRow key={i} url={affiliation}/>
    });

    return(
      <div style={{ padding: '20px', textAlign: 'center' }}>
        {this.state.loading && (
          <div>
            <p>Loading character...</p>
          </div>
        )}

        {this.state.error && (
          <div style={{ color: 'red', marginBottom: '20px' }}>
            <p>{this.state.error}</p>
          </div>
        )}

        {this.state.loadedCharacter && !this.state.loading && (
          <div>
            {this.state.image && (
              <img 
                src={this.state.image} 
                alt={this.state.name}
                style={{ 
                  maxWidth: '300px', 
                  maxHeight: '400px',
                  borderRadius: '10px',
                  marginBottom: '20px'
                }}
              />
            )}
            <h1 style={{ color: '#FFE81F' }}>{this.state.name}</h1>
            <p><strong>Height:</strong> {this.state.height}</p>
            <p><strong>Homeworld:</strong> {this.state.homeworld}</p>
            
            {this.state.affiliations.length > 0 && (
              <div>
                <h3>Affiliations:</h3>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {movie}
                </ul>
              </div>
            )}
          </div>
        )}
     
        <button 
          type='button'
          onClick={() => this.getNewCharacter()}
          disabled={this.state.loading}
          style={{
            backgroundColor: '#FFE81F',
            color: '#000',
            border: 'none',
            padding: '12px 24px',
            fontSize: '16px',
            fontWeight: 'bold',
            borderRadius: '5px',
            cursor: this.state.loading ? 'not-allowed' : 'pointer',
            marginTop: '20px',
            opacity: this.state.loading ? 0.6 : 1,
          }}
        >
          {this.state.loading ? 'Loading...' : 'Randomize Character'}
        </button>
      </div>
    )
  }
}

function App() {
  return (
    <div style={{ 
      backgroundColor: '#000', 
      color: '#fff', 
      minHeight: '100vh',
      fontFamily: 'Arial, sans-serif'
    }}>
      <header style={{ padding: '20px' }}>
        <h2 style={{ color: '#FFE81F', textAlign: 'center', marginBottom: '30px' }}>
          Star Wars Character Generator
        </h2>
        <StarWars />
      </header>
    </div>
  );
}

export default App;