import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useKeenSlider } from "keen-slider/react";
import axios from "axios";
import Countdown from "../UI/Countdown.jsx"
import NewItemsSkeleton from "../UI/NewItemsSkeleton.jsx"


const NewItems = () => {
  const [loading, setLoading] = useState(true);
  const [newItems, setNewItems] = useState([]);

  const [sliderRef, instanceRef] = useKeenSlider({
  loop: true,
  slides: { perView: 4, spacing: 15 },
  breakpoints: {
  "(max-width: 1200px)": {
    slides: { perView: 3, spacing: 15 },
  }, "(max-width: 900px)": {
    slides: {perView: 2, spacing: 15 },
  }, "(max-width: 600px)": {
    slides: {perView: 1, }
  }
}
});

  useEffect(() => {
    async function fetchNewItems() {
      const response = await axios.get("https://us-central1-nft-cloud-functions.cloudfunctions.net/newItems");
      console.log(response.data)
      setNewItems(response.data);
      setLoading(false);
    }
    fetchNewItems();
  }, []);

  useEffect(() => {
  instanceRef.current?.update();
}, [newItems, loading])

  return (
    <section id="section-items" className="no-bottom">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center">
              <h2>New Items</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>
          <div className="slider-wrapper">
          <button className="arrow-btn__back" onClick={() => instanceRef.current?.prev()}> <i className="fa fa-angle-left"></i> </button>
         <div ref={sliderRef} className="keen-slider">{loading ? (<NewItemsSkeleton />) : newItems.map((newItem) => (
           <div className="keen-slider__slide" key={newItem.id}>
              <div className="nft__item">
                <div className="author_list_pp">
                 <Link to="/author">
                    <img src={newItem.authorImage} className="lazy" alt="" /><i className="fa fa-check"></i>
                  </Link>
                </div>
              {newItem.expiryDate && <Countdown expiryDate={newItem.expiryDate} />}

                <div className="nft__item_wrap">
                  <div className="nft__item_extra">
                    <div className="nft__item_buttons">
                      <button>Buy Now</button>
                      <div className="nft__item_share">
                        <h4>Share</h4>
                        <a href="" target="_blank" rel="noreferrer">
                          <i className="fa fa-facebook fa-lg"></i>
                        </a>
                        <a href="" target="_blank" rel="noreferrer">
                          <i className="fa fa-twitter fa-lg"></i>
                        </a>
                        <a href="">
                          <i className="fa fa-envelope fa-lg"></i>
                        </a>
                      </div>
                    </div>
                  </div>

                  <Link to={`/item-details/${newItem.nftId}`}>
                    <img
                      src={newItem.nftImage}
                      className="lazy nft__item_preview"
                      alt=""
                    />
                  </Link>
                </div>
                <div className="nft__item_info">
                  <Link to={`/item-details/${newItem.nftId}`}>
                    <h4>{newItem.title}</h4>
                  </Link>
                  <div className="nft__item_price">{newItem.price} ETH</div>
                  <div className="nft__item_like">
                    <i className="fa fa-heart"></i>
                    <span>{newItem.likes}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
          </div>
          <button className="arrow-btn__forward" onClick={() => instanceRef.current?.next()}> <i className="fa fa-angle-right"></i></button>
        </div>
        </div>
      </div>
    </section>
  );
};

export default NewItems;

