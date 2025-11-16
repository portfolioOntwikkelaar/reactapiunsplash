import React from "react"

import ImageList from "../ImageList/ImageList"
import ImageSearch from "../ImageSearch/ImageSearch"


const UNSPLASH_ACCESS_KEY = process.env.REACT_APP_UNSPLASH_KEY;
class App extends React.Component {
  state = {
    images: [],
    error: null
  }
  handleMakeRequest = async (e) => {
  e.preventDefault();
  const searchValue = e.target.elements.searchValue.value;

  if (!searchValue) {
    this.setState({ error: "Please provide a value." });
    return;
  }

  try {
    const request = await fetch(
      `https://api.unsplash.com/search/photos?query=${searchValue}&per_page=15&client_id=${UNSPLASH_ACCESS_KEY}`
    );
    const results = await request.json();

    const mappedImages = results.results.map(img => ({
      id: img.id,
      largeImageURL: img.urls.regular,
      tags: img.alt_description || "No description",
      user: img.user.name,
      pageURL: img.links.html
    }));

    this.setState({ images: mappedImages, error: null });
  } catch (err) {
    this.setState({ error: "Error fetching images." });
  }
};
  render() {
    return (
      <div>
        <ImageSearch handleMakeRequest={this.handleMakeRequest} />
        { 
          this.state.error !== null ? 
          <div style={{ color:"#fff", textAlign:"center" }}>{ this.state.error }</div> : 
          <ImageList images={this.state.images} /> 
        }
      </div>
    )
  }
}

export default App