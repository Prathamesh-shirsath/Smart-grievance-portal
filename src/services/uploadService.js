export const uploadImage =
  async (imageFile) => {
    try {
      const formData =
        new FormData();

      formData.append(
        "file",
        imageFile
      );

      formData.append(
        "upload_preset",
        "complaint_images"
      );

      const response =
        await fetch(
          "https://api.cloudinary.com/v1_1/deraxhgjn/image/upload",
          {
            method: "POST",
            body: formData,
          }
        );

      const data =
        await response.json();

      return data.secure_url;
    } catch (error) {
      throw error;
    }
  };