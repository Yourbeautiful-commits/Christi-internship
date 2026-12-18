import Skeleton from "./Skeleton";

const HotCollectionSkeleton = () => {
return(
  <>
  {new Array(4).fill(0).map((_, index) => (
  <div className="keen-slider__slide" key={index}>
    <div className="nft_coll">
      <Skeleton width="100%" height="200px" />
      <Skeleton width="50px" height="50px" borderRadius="50%" />
      <Skeleton width="100px" height="20px" />
      <Skeleton width="60px" height="20px" />
    </div>
  </div>
))}
  </>
);
}

export default HotCollectionSkeleton