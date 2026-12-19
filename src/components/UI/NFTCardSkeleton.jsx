import Skeleton from "./Skeleton";

const NFTCardSkeleton = () => {
  return (
    <div className="nft__item">
      <div className="author_list_pp">
        <Skeleton width="50px" height="50px" borderRadius="50%" />
      </div>
      <Skeleton width="100%" height="200px" />
      <div className="nft__item_info">
        <Skeleton width="100px" height="20px" />
        <Skeleton width="60px" height="20px" />
      </div>
    </div>
  );
};

export default NFTCardSkeleton;