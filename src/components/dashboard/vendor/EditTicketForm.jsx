import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Card, Button, Input, Select, Textarea } from '../../common';
import PerksSelector from './PerksSelector';
import ImageUploader from './ImageUploader';
import { transportTypeOptions } from '../../../data/transportTypes';
import { locationNames } from '../../../data/locations';
import { isFutureDate } from '../../../utils/validators';
import { formatDateForInput, formatTimeForInput, getMinDate } from '../../../utils/dateUtils';

const EditTicketForm = ({ ticket, onSubmit, onCancel, isLoading = false }) => {
  const [selectedPerks, setSelectedPerks] = useState(ticket?.perks || []);
  const [imageUrl, setImageUrl] = useState(ticket?.image || '');

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: ticket?.title || '',
      fromLocation: ticket?.fromLocation || '',
      toLocation: ticket?.toLocation || '',
      transportType: ticket?.transportType || '',
      price: ticket?.price || '',
      quantity: ticket?.quantity || '',
      departureDate: formatDateForInput(ticket?.departureDate) || '',
      departureTime: formatTimeForInput(ticket?.departureTime) || '',
      description: ticket?.description || '',
    },
  });

  useEffect(() => {
    if (ticket) {
      reset({
        title: ticket.title,
        fromLocation: ticket.fromLocation,
        toLocation: ticket.toLocation,
        transportType: ticket.transportType,
        price: ticket.price,
        quantity: ticket.quantity,
        departureDate: formatDateForInput(ticket.departureDate),
        departureTime: formatTimeForInput(ticket.departureTime),
        description: ticket.description || '',
      });
      setSelectedPerks(ticket.perks || []);
      setImageUrl(ticket.image || '');
    }
  }, [ticket, reset]);

  const locationOptions = locationNames.map((loc) => ({
    value: loc,
    label: loc,
  }));

  const handleFormSubmit = (data) => {
    const updatedData = {
      ...data,
      price: parseFloat(data.price),
      quantity: parseInt(data.quantity),
      image: imageUrl,
      perks: selectedPerks,
    };

    onSubmit(updatedData);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      {/* Basic Information */}
      <Card>
        <h3 className="text-lg font-semibold text-base-content mb-4">
          Basic Information
        </h3>
        
        <div className="space-y-4">
          <Input
            label="Ticket Title"
            placeholder="Enter ticket title"
            error={errors.title?.message}
            {...register('title', {
              required: 'Title is required',
              minLength: {
                value: 3,
                message: 'Title must be at least 3 characters',
              },
            })}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="From Location"
              options={locationOptions}
              error={errors.fromLocation?.message}
              {...register('fromLocation', {
                required: 'From location is required',
              })}
            />
            <Select
              label="To Location"
              options={locationOptions}
              error={errors.toLocation?.message}
              {...register('toLocation', {
                required: 'To location is required',
              })}
            />
          </div>

          <Select
            label="Transport Type"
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
            error={errors.price?.message}
            {...register('price', {
              required: 'Price is required',
              min: { value: 0, message: 'Price cannot be negative' },
            })}
          />
          <Input
            label="Ticket Quantity"
            type="number"
            min="0"
            max="1000"
            error={errors.quantity?.message}
            {...register('quantity', {
              required: 'Quantity is required',
              min: { value: 0, message: 'Quantity cannot be negative' },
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

      {/* Image */}
      <Card>
        <h3 className="text-lg font-semibold text-base-content mb-4">
          Ticket Image
        </h3>
        <ImageUploader
          imageUrl={imageUrl}
          onUpload={setImageUrl}
          onRemove={() => setImageUrl('')}
        />
      </Card>

      {/* Description */}
      <Card>
        <h3 className="text-lg font-semibold text-base-content mb-4">
          Description
        </h3>
        <Textarea
          placeholder="Enter additional details..."
          rows={4}
          {...register('description')}
        />
      </Card>

      {/* Actions */}
      <div className="flex justify-end gap-4">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          type="submit"
          variant="primary"
          isLoading={isLoading}
          disabled={!imageUrl}
        >
          Update Ticket
        </Button>
      </div>
    </form>
  );
};

export default EditTicketForm;