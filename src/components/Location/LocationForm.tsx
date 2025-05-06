import React, { useState, useEffect } from "react";
import { Form, Input, Button, addToast } from "@heroui/react";
import LocationService from "@/Services/LocationService";
import { Navigate, useNavigate } from "react-router-dom";

export type Location = {
  id?: string; // Optional for create mode
  name: string;
  description?: string;
  active: boolean;
};

type LocationFormProps = {
  location?: Location; // If provided, the form is in update mode
  onSuccess?: () => void; // Callback for successful submission
};

export default function LocationForm({ location, onSuccess }: LocationFormProps) {
  const [formData, setFormData] = useState<Location>({
    name: "",
    description: "",
    active: true,
  });
  const navigate = useNavigate();
  // Populate form data if in update mode
  useEffect(() => {
    if (location) {
      setFormData(location);
    }
  }, [location]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      if (location?.id) {
        // Update mode
        await LocationService.updateLocation(location.id, formData);
      } else {
        // Create mode
        await LocationService.createLocation(formData);
        addToast({
          title: "Success",
          description: location ? "Location updated successfully!" : "Location created successfully!",
          color: "success",
        });
        // Navigate to location table
        navigate("/locations");
      }
      if (onSuccess) onSuccess(); // Trigger callback on success
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const handleReset = () => {
    if (location) {
      setFormData(location); // Reset to initial location data in update mode
    } else {
      setFormData({ name: "", description: "", active: true }); // Reset to default values in create mode
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md">
        <Form
          className="flex flex-col gap-4"
          onSubmit={handleSubmit}
          onReset={handleReset}
        >
          <h1 className="text-2xl font-bold mb-4 text-center">
            {location ? "Update Location" : "Create Location"}
          </h1>

          <Input
            isRequired
            label="Name"
            labelPlacement="outside"
            name="name"
            placeholder="Enter location name"
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />

          <Input
            label="Description"
            labelPlacement="outside"
            name="description"
            placeholder="Enter location description"
            type="text"
            value={formData.description || ""}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />

          <div className="flex items-center gap-2">
            <label htmlFor="active" className="text-sm font-medium">
              Active
            </label>
            <input
              id="active"
              type="checkbox"
              checked={formData.active}
              onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
            />
          </div>

          <div className="flex gap-2">
            <Button color="primary" type="submit">
              {location ? "Update" : "Create"}
            </Button>
            <Button type="reset" variant="flat">
              Reset
            </Button>
          </div>
        </Form>
      </div>
    </div>
  );
}