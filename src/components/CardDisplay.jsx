import { useState } from "react";
import Avatar from "./Avatar";
import avatar from "../assets/images/image 2.svg";
import Logo from "./Logo";
import Modal from "./Modal";
import "@fortawesome/fontawesome-free/css/all.min.css";
import pencil from "../assets/icons/pencil.svg";
import valThorens from "../assets/images/Vol-.Thoren.svg";
import restaurant from "../assets/images/Restauurant.svg";
import cafe from "../assets/images/pexels-kassandre-pedro-8639743 1 (2).svg";
import bridge from "../assets/images/Long-Bridg.svg";
import tunnel from "../assets/images/Tunnel-.svg";
import mountainHouse from "../assets/images/Mountain-House.svg";
import Footer from "./Footer";

const gridAssets = [
  { image: valThorens, title: "Val Thorens" },
  { image: restaurant, title: "Restaurant Terrace" },
  { image: cafe, title: "An Outdoor Cafe" },
  { image: bridge, title: "A Very Long Bridge Over the Forest" },
  { image: tunnel, title: "Tunnel with Morning Light" },
  { image: mountainHouse, title: "Mountain House" },
];

function DisplayCards() {
  const [imagePreview, setImagePreview] = useState({ image: null, title: "" });
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPostModal, setShowPostModal] = useState(false);
  const [newPost, setNewPost] = useState({
    image: null,
    title: "",
    liked: false,
  });
  const [profile, setProfile] = useState({
    name: "Bessie Coleman",
    title: "Civil Aviator",
    image: avatar,
  });
  const [likedPosts, setLikedPosts] = useState({});

  const toggleHeart = (index) => {
    setLikedPosts((prev) => {
      const newState = { ...prev, [index]: !prev[index] };
      console.log("Updated likedPosts:", newState);
      return newState;
    });
  };

  return (
    <div className="">
      <div className="header">
        <Logo />
      </div>

      {/* DESKTOP VERSION */}
      <div className="hidden lg:block px-15 py-10">
        <div className="">
          <div className="flex gap-4">
            <div className="avatar mb-10">
              <Avatar />
            </div>

            <div className="bio">
              <h2 className="font-semibold text-lg w-full">{profile.name}</h2>
              <p className="title">{profile.title}</p>

              <div className="mt-30">
                <a
                  href="javascript:void(0);"
                  className="edit-profile flex gap-1"
                  onClick={(e) => {
                    e.preventDefault();
                    setShowEditModal(true);
                  }}
                >
                  <img src={pencil} alt="pencil" className="" />
                  Edit Profile
                </a>
              </div>
            </div>

            <div className="btn-section ml-[69%] ">
              <button
                className="new-post bg-[#1c1c1c] p-3 rounded-sm text-[#fdf6e9]"
                onClick={() => setShowPostModal(true)}
              >
                {" "}
                + New Post
              </button>
            </div>
          </div>
        </div>

        <hr className="mb-10" />

        <div className="grid grid-cols-3 gap-5">
          {gridAssets.map((data, index) => (
            <div key={index} className="">
              <img
                src={data.image}
                alt={data.title}
                className="image-cards rounded-lg w-full"
                onClick={() =>
                  setImagePreview({ image: data.image, title: data.title })
                }
                style={{ cursor: "pointer" }}
              />
              <div className="card-label flex justify-between py-2">
                <p className="text-lg font-semibold">{data.title}</p>
                <i
                  className={
                    likedPosts[index]
                      ? "fa-solid fa-heart like-btn"
                      : "fa-regular fa-heart like-btn"
                  }
                  aria-label="Like button"
                  onClick={() => toggleHeart(index)}
                ></i>
              </div>
            </div>
          ))}
        </div>

        <hr className="mt-5 mb-5" />

        <div className="text-center">
          <Footer />
        </div>
      </div>

      {/* MOBILE VERSION */}
      <div className="lg:hidden px-4 py-6">
        {/* Mobile Profile Section */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="avatar mb-4">
            <Avatar />
          </div>
          
          <div className="bio mb-4">
            <h2 className="font-semibold text-xl mb-1">{profile.name}</h2>
            <p className="text-gray-600 mb-3">{profile.title}</p>
            
            <a
              href="javascript:void(0);"
              className="edit-profile flex items-center justify-center gap-2 text-sm "
              onClick={(e) => {
                e.preventDefault();
                setShowEditModal(true);
              }}
            >
              <img src={pencil} alt="pencil" className="w-4 h-4" />
              Edit Profile
            </a>
          </div>

          <button
            className="new-post bg-[#1c1c1c] px-6 py-3 rounded-lg text-[#fdf6e9] w-full max-w-xs"
            onClick={() => setShowPostModal(true)}
          >
            + New Post
          </button>
        </div>

        <hr className="mb-6" />

        
        <div className="space-y-6">
          {gridAssets.map((data, index) => (
            <div key={index} className=" rounded-lg shadow-sm">
              <img
                src={data.image}
                alt={data.title}
                className="image-cards rounded-lg w-full h-64 object-cover"
                onClick={() =>
                  setImagePreview({ image: data.image, title: data.title })
                }
                style={{ cursor: "pointer" }}
              />
              <div className="card-label flex justify-between items-center p-4">
                <p className="text-lg font-semibold">{data.title}</p>
                <i
                  className={
                    likedPosts[index]
                      ? "fa-solid fa-heart like-btn text-red-500 text-xl"
                      : "fa-regular fa-heart like-btn text-gray-400 text-xl"
                  }
                  aria-label="Like button"
                  onClick={() => toggleHeart(index)}
                ></i>
              </div>
            </div>
          ))}
        </div>

        <hr className="mt-6 mb-6" />

        <div className="text-center">
          <Footer />
        </div>
      </div>

      {/* MODALS - Work for both desktop and mobile */}
      <Modal isOpen={showEditModal} onClose={() => setShowEditModal(false)}>
        <div className="flex flex-col space-y-4">
          <h3 className="text-center text-xl font-semibold">Edit Profile</h3>
          <input
            type="text"
            placeholder="Update name"
            autoFocus
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
          />
          <input
            type="text"
            placeholder="Update title"
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) => setProfile({ ...profile, title: e.target.value })}
          />
          <input
            type="file"
            accept="image/*"
            className="w-full p-3 border border-gray-300 rounded-lg"
            onChange={(e) =>
              setProfile({
                ...profile,
                image: URL.createObjectURL(e.target.files[0]),
              })
            }
          />
          <button
            className="w-full bg-[#1c1c1c] text-white p-3 rounded-lg hover:bg-[#212121cc] transition-colors"
            onClick={() => setShowEditModal(false)}
          >
            Save Changes
          </button>
        </div>
      </Modal>

      <Modal isOpen={showPostModal} onClose={() => setShowPostModal(false)}>
        <div className="flex flex-col space-y-4">
          <h3 className="text-center text-xl font-semibold">Create a New Post</h3>
          <input 
            type="file" 
            accept="image/*" 
            className="w-full p-3 border border-gray-300 rounded-lg"
            onChange={(e) =>
              setNewPost({
                ...newPost,
                image: URL.createObjectURL(e.target.files[0]),
              })
            }
          />
          <input 
            type="text" 
            placeholder="Post title" 
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
          />
          <button 
            className="w-full bg-[#1c1c1c] text-white p-3 rounded-lg hover:bg-[#212121cc] transition-colors"
            onClick={() => {
              console.log("Posting...", newPost);
              setShowPostModal(false);
            }}
          >
            Post
          </button>
        </div>
      </Modal>

      {/* Image Preview Modal */}
      <Modal
        isOpen={!!imagePreview.image}
        onClose={() => setImagePreview({ image: null, title: "" })}
      >
        <div className="flex flex-col">
          <img
            src={imagePreview.image}
            alt="Preview"
            className="w-full rounded-lg mb-4"
          />
          <div className="flex justify-between items-center">
            <p className="text-lg font-semibold">{imagePreview.title}</p>
            <i
              className={
                likedPosts[imagePreview.title]
                  ? "fa-solid fa-heart text-red-500 text-xl cursor-pointer"
                  : "fa-regular fa-heart text-gray-400 text-xl cursor-pointer"
              }
              aria-label="Like button"
              onClick={() => toggleHeart(imagePreview.title)}
            ></i>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default DisplayCards;