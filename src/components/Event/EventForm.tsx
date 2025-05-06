import React, { useState, useEffect } from "react";
import { Form, Input, Button, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, addToast } from "@heroui/react";
import EventService from "@/Services/EventService";
import LocationService from "@/Services/LocationService";
import UserService from "@/Services/UserService";
import * as XLSX from "xlsx";

export type Event = {
  id?: string; // Optional for update mode
  name: string;
  date: string;
  description?: string;
  location: string;
  active: boolean;
  attendees: string[]; // Array of user IDs
};

type EventFormProps = {
  event?: Event; // If provided, the form is in update mode
  onSuccess?: () => void; // Callback for successful submission
};

export default function EventForm({ event, onSuccess }: EventFormProps) {
  const [formData, setFormData] = useState<Event>({
    name: "",
    date: "",
    description: "",
    location: "",
    active: true,
    attendees: [],
  });

  const [locations, setLocations] = useState<string[]>([]); // List of locations
  const [users, setUsers] = useState<{ id: string; name: string }[]>([]); // List of users
  const [selectedLocation, setSelectedLocation] = useState<string>("Select location"); // Selected location text

  // Populate form data if in update mode
  useEffect(() => {
    if (event) {
      setFormData(event);
      setSelectedLocation(event.location || "Select location");
    }
  }, [event]);

  // Fetch locations
  useEffect(() => {
    const fetchLocations = async () => {
      try {
        const response = await LocationService.getAllLocations();
        setLocations(response.map((location: any) => location.name));
      } catch (error) {
        console.error("Error fetching locations:", error);
      }
    };

    fetchLocations();
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const data = new Uint8Array(event.target?.result as ArrayBuffer);
      const workbook = XLSX.read(data, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(sheet);

      // Map Excel data to user schema
      const mappedUsers = jsonData.map((row: any) => ({
        id: row.Email, // Assuming 'Email' is unique and used as ID
        name: row.Name, // Map 'Name' to 'name'
      }));
      setUsers(mappedUsers);
      setFormData({ ...formData, attendees: mappedUsers.map((user) => user.id) });
    };
    reader.readAsArrayBuffer(file);
  };

  const handleGenerateExcel = async () => {
    try {
      const response = await UserService.getUsers(); // Fetch all users
      const users = response.map((user: any) => ({
        Name: user.name,
        Email: user.email,
        Active: user.active ? "Yes" : "No",
      }));

      const worksheet = XLSX.utils.json_to_sheet(users);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Users");

      XLSX.writeFile(workbook, "Users.xlsx");
    } catch (error) {
      console.error("Error generating Excel:", error);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      if (event?.id) {
        // Update mode
        await EventService.updateEvent(event.id, formData);
      } else {
        // Create mode
       
        await EventService.createEvent(formData);
        addToast({
            title: "Success",
              description: "Event created successfully!",
              color: "success",
          });
      }
      if (onSuccess) onSuccess(); // Trigger callback on success
    } catch (error) {
      console.error("Error submitting form:", error);
      addToast({
        title: "Error",
          description: "Event not created successfully!",
          color: "danger",
      });
    }
  };

  const handleReset = () => {
    if (event) {
      setFormData(event); // Reset to initial event data in update mode
    } else {
      setFormData({
        name: "",
        date: "",
        description: "",
        location: "",
        active: true,
        attendees: [],
      }); // Reset to default values in create mode
      setSelectedLocation("Select location");
    }
  };

  return (
    <div className="flex justify-center items-center m-14 ">
      <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md">
        <Form
          className="flex flex-col gap-4"
          onSubmit={handleSubmit}
          onReset={handleReset}
        >
          <h1 className="text-2xl font-bold mb-4 text-center">
            {event ? "Update Event" : "Create Event"}
          </h1>

          <Input
            isRequired
            label="Name"
            labelPlacement="outside"
            name="name"
            placeholder="Enter event name"
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />

          <Input
            isRequired
            label="Date"
            labelPlacement="outside"
            name="date"
            placeholder="Enter event date"
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          />

          <Input
            label="Description"
            labelPlacement="outside"
            name="description"
            placeholder="Enter event description"
            type="text"
            value={formData.description || ""}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
          />

<Dropdown>
    <DropdownTrigger>
      <Button variant="bordered">
        {selectedLocation}
      </Button>
     
    </DropdownTrigger>
    
    <DropdownMenu aria-label="Locations">
      {locations.map((location) => (
        <DropdownItem
          key={location}
          onPress={() => {
            setFormData({ ...formData, location });
            setSelectedLocation(location);
          }}
        >
          {location}
        </DropdownItem>
      ))}
    </DropdownMenu>
  </Dropdown>
  

          <div>
            <label className="block text-sm font-medium mb-2">
              Upload Attendees (Excel)
            </label>
            <input
              type="file"
              accept=".xlsx, .xls"
              onChange={handleFileUpload}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
            />
          </div>

          <Button color="secondary" onClick={handleGenerateExcel}>
            Generate Excel
          </Button>

          <div className="flex items-center gap-2">
            <label htmlFor="active" className="text-sm font-medium">
              Active
            </label>
            <input
              id="active"
              type="checkbox"
              checked={formData.active}
              onChange={(e) =>
                setFormData({ ...formData, active: e.target.checked })
              }
            />
          </div>

          <div className="flex gap-2">
            <Button color="primary" type="submit">
              {event ? "Update" : "Create"}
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