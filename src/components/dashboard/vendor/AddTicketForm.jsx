import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { HiPhotograph } from 'react-icons/hi';
import { useAuth } from '../../../hooks';
import { Card, Button, Input, Select, Textarea } from '../../common';
import PerksSelector from './PerksSelector';
import ImageUploader from './ImageUploader';
import DateTimePicker from './DateTimePicker';
import { transportTypeOptions } from '../../../data/transportTypes';
import { locationNames } from '../../../data/locations';
import { validateTicketForm, isFutureDate } from '../../../utils/validators';
import { getMinDate } from '../../../utils/dateUtils';

const AddTicketForm = ({ onSubmit, isLoading = false }) => {
  const { user, dbUser } = useAuth();
  const [selectedPerks, setSelectedPerks] = useState([]);
  const [imageUrl, setImageUrl] = useState('');

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      title: '',
      fromLocation: '',
      toLocation: '',
      transportType: '',
      price: '',
      quantity: '',
      departureDate: '',
      departureTime: '',
      description: '',
    },
  });

  const locationOptions = locationNames.map((loc) => ({
    value: loc,
    label: loc,
  }));

  const handleFormSubmit = (data) => {
    const ticketData = {
      ...data,
      price: parseFloat(data.price),
      quantity: parseInt(data.quantity),
      image: imageUrl,
      perks: selectedPerks,
      vendor: {
        name: dbUser?.name || user?.displayName,
        email: dbUser?.email || user?.email,
      },
    };

    onSubmit(ticketData, () => {
      reset();
      setSelectedPerks([]);
      setImageUrl('');
    });
  };

  const handleImageUpload = (url) => {
    setImageUrl(url);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      {/* Basic Information */}
      <Card>
        <h3 className="text-lg font-semibold text-base-content mb-4">
          Basic Information
        </h3>
        
        <div className="space-y-4">
          {/* Title */}
          <Input
            label="Ticket Title"
            placeholder="Enter ticket title (e.g., Dhaka to Chittagong Express)"
            error={errors.title?.message}
            {...register('title', {
              required: 'Title is required',
              minLength: {
                value: 3,
                message: 'Title must be at least 3 characters',
              },
              maxLength: {
                value: 100,
                message: 'Title cannot exceed 100 characters',
              },
            })}
          />

          {/* Route */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="From Location"
              placeholder="Select departure location"
              options={locationOptions}
              error={errors.fromLocation?.message}
              {...register('fromLocation', {
                required: 'From location is required',
              })}
            />
            <Select
              label="To Location"
              placeholder="Select destination"
              options={locationOptions}
              error={errors.toLocation?.message}
              {...register('toLocation', {
                required: 'To location is required',
                validate: (value) => {
                  const from = watch('fromLocation');
                  return value !== from || 'Destination must be different from departure';
                },
              })}
            />
          </div>

          {/* Transport Type */}
          <Select
            label="Transport Type"
            placeholder="Select transport type"
            options={transportTypeOptions}
            error={errors.transportType?.message}
            {...register('transportType', {
              required: 'Transport type is required',
            })}
          />
        </div>
      </Card>

      {/* Pricing & Quantity */}
      <Card>
        <h3 className="text-lg font-semibold text-base-content mb-4">
          Pricing & Availability
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Price (per ticket)"
            type="number"
            step="0.01"
            min="0"
            placeholder="Enter price"
            error={errors.price?.message}
            {...register('price', {
              required: 'Price is required',
              min: {
                value: 0,
                message: 'Price cannot be negative',
              },
            })}
          />
          <Input
            label="Ticket Quantity"
            type="number"
            min="1"
            max="1000"
            placeholder="Enter quantity"
            error={errors.quantity?.message}
            {...register('quantity', {
              required: 'Quantity is required',
              min: {
                value: 1,
                message: 'Minimum quantity is 1',
              },
              max: {
                value: 1000,
                message: 'Maximum quantity is 1000',
              },
            })}
          />
        </div>
      </Card>

      {/* Date & Time */}
      <Card>
        <h3 className="text-lg font-semibold text-base-content mb-4">
          Departure Schedule
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Departure Date"
            type="date"
            min={getMinDate()}
            error={errors.departureDate?.message}
            {...register('departureDate', {
              required: 'Departure date is required',
              validate: (value) =>
                isFutureDate(value) || 'Departure date must be in the future',
            })}
          />
          <Input
            label="Departure Time"
            type="time"
            error={errors.departureTime?.message}
            {...register('departureTime', {
              required: 'Departure time is required',
            })}
          />
        </div>
      </Card>

      {/* Perks */}
      <Card>
        <h3 className="text-lg font-semibold text-base-content mb-4">
          Perks & Amenities
        </h3>
        <PerksSelector
          selectedPerks={selectedPerks}
          onChange={setSelectedPerks}
        />
      </Card>

      {/* Image Upload */}
      <Card>
        <h3 className="text-lg font-semibold text-base-content mb-4">
          Ticket Image
        </h3>
        <ImageUploader
          imageUrl={imageUrl}
          onUpload={handleImageUpload}
          onRemove={() => setImageUrl('')}
        />
        {!imageUrl && (
          <p className="text-sm text-error mt-2">Image is required</p>
        )}
      </Card>

      {/* Description */}
      <Card>
        <h3 className="text-lg font-semibold text-base-content mb-4">
          Description (Optional)
        </h3>
        <Textarea
          placeholder="Enter additional details about this ticket..."
          rows={4}
          error={errors.description?.message}
          {...register('description', {
            maxLength: {
              value: 1000,
              message: 'Description cannot exceed 1000 characters',
            },
          })}
        />
      </Card>

      {/* Vendor Info (Read Only) */}
      <Card>
        <h3 className="text-lg font-semibold text-base-content mb-4">
          Vendor Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Vendor Name"
            value={dbUser?.name || user?.displayName || ''}
            disabled
            className="bg-base-200"
          />
          <Input
            label="Vendor Email"
            value={dbUser?.email || user?.email || ''}
            disabled
            className="bg-base-200"
          />
        </div>
      </Card>

      {/* Submit Button */}
      <div className="flex justify-end gap-4">
        <Button
          type="button"
          variant="ghost"
          onClick={() => {
            reset();
            setSelectedPerks([]);
            setImageUrl('');
          }}
        >
          Reset
        </Button>
        <Button
          type="submit"
          variant="primary"
          isLoading={isLoading}
          disabled={!imageUrl}
        >
          Add Ticket
        </Button>
      </div>
    </form>
  );
};

export default AddTicketForm;