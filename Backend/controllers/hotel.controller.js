import Hotel from "../models/hotel.model.js";

//register a new hotel

export const registerHotel = async (req, res) => {
  const { id } = req.user;

  try {
    //to check if the hotel already exists
    const { hotelName, hotelAddress, rating, price, amenities } = req.body;
    const image = req.file.filename;
    if (
      !hotelName ||
      !hotelAddress ||
      !rating ||
      !price ||
      !amenities ||
      !image
    ) {
      return res.status(400).json({ message: "All fields are required", success: false });
    }
    const newHotel = new Hotel({
        //create a new hotel and save it to the database
      hotelName,
      hotelAddress,
      rating,
      price,
      amenities,
      image,
      owner: id,
    });
    await newHotel.save();
    return res.status(201).json({ message: "Hotel registered successfully", success: true });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

//get owner hotels
export const getOwnerHotels = async (req, res) => {
//get the hotels of the logged in owner and populate the owner field with the owner's name and email
  const { id } = req.user;
  try {
    const hotels = await Hotel.find({ owner: id })
    .populate //populate the owner field with the owner's name and email
    (
      "owner",
      "name email",
    );
    return res.status(200).json({ hotels, success: true });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

//get all hotels
export const getAllHotels = async (req, res) => {
  try {
    const hotels = await Hotel.find().populate("owner", "name email");
    return res.status(200).json({ hotels, success: true });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

// Delete a hotel belonging to the logged-in owner.
export const deleteHotel = async (req, res) => {
  const { hotelId } = req.params;
  const { id } = req.user;

  try {
    const deletedHotel = await Hotel.findOneAndDelete({
      _id: hotelId,
      owner: id,
    });

    if (!deletedHotel) {
      return res.status(404).json({
        message: "Hotel not found or you are not authorized to delete it",
        success: false,
      });
    }

    return res.status(200).json({
      message: "Hotel deleted successfully",
      success: true,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};
