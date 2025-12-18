import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { HiPencil, HiMail, HiPhone, HiLocationMarker, HiCamera } from 'react-icons/hi';
import { useAuth, useImageUpload } from '../../../hooks';
import { Card, Button, Avatar, Input, Badge } from '../../common';
import { formatUserRole } from '../../../utils/formatters';
import { showSuccess, showError } from '../../../utils/toastUtils';
import { cn } from '../../../utils/cn';

const ProfileCard = ({ user, onUpdate, isLoading = false }) => {
  const [isEditing, setIsEditing] = useState(false);
  const { uploadImageWithToast, isUploading } = useImageUpload();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: user?.name || '',
      phone: user?.phone || '',
      address: user?.address || '',
      photoURL: user?.photoURL || '',
    },
  });

  const watchPhotoURL = watch('photoURL');

  const handleCancel = () => {
    reset({
      name: user?.name || '',
      phone: user?.phone || '',
      address: user?.address || '',
      photoURL: user?.photoURL || '',
    });
    setIsEditing(false);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const url = await uploadImageWithToast(file);
        setValue('photoURL', url);
      } catch (error) {
        console.error('Image upload error:', error);
      }
    }
  };

  const onSubmit = async (data) => {
    try {
      await onUpdate(data);
      showSuccess('Profile updated successfully!');
      setIsEditing(false);
    } catch (error) {
      showError(error.message || 'Failed to update profile');
    }
  };

  const roleInfo = formatUserRole(user?.role);

  return (
    <Card className="overflow-hidden">
      {/* Header Background */}
      <div className="h-24 bg-gradient-to-r from-primary to-primary/70 -m-4 mb-0" />

      {/* Profile Content */}
      <div className="relative px-4 pb-4">
        {/* Avatar */}
        <div className="relative -mt-12 mb-4">
          <div className="relative inline-block">
            <Avatar
              src={isEditing ? watchPhotoURL : user?.photoURL}
              name={user?.name}
              size="2xl"
              className="ring-4 ring-base-100"
            />
            {isEditing && (
              <label className="absolute bottom-0 right-0 p-2 bg-primary text-white rounded-full cursor-pointer hover:bg-primary-focus transition-colors">
                <HiCamera className="w-4 h-4" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  disabled={isUploading}
                />
              </label>
            )}
          </div>
        </div>

        {isEditing ? (
          /* Edit Form */
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label="Full Name"
              placeholder="Enter your name"
              error={errors.name?.message}
              {...register('name', {
                required: 'Name is required',
                minLength: {
                  value: 2,
                  message: 'Name must be at least 2 characters',
                },
              })}
            />

            <Input
              label="Phone Number"
              placeholder="Enter your phone number"
              error={errors.phone?.message}
              {...register('phone')}
            />

            <Input
              label="Address"
              placeholder="Enter your address"
              error={errors.address?.message}
              {...register('address')}
            />

            <Input
              label="Photo URL"
              placeholder="Enter photo URL or upload above"
              error={errors.photoURL?.message}
              {...register('photoURL')}
            />

            <div className="flex gap-3 pt-2">
              <Button
                type="button"
                variant="ghost"
                onClick={handleCancel}
                disabled={isLoading}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                isLoading={isLoading || isUploading}
              >
                Save Changes
              </Button>
            </div>
          </form>
        ) : (
          /* Profile Display */
          <>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-xl font-bold text-base-content">
                  {user?.name}
                </h2>
                <Badge variant={roleInfo.color} className="mt-1">
                  {roleInfo.label}
                </Badge>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsEditing(true)}
                leftIcon={<HiPencil className="w-4 h-4" />}
              >
                Edit
              </Button>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-base-content/70">
                <HiMail className="w-5 h-5 text-primary" />
                <span>{user?.email}</span>
              </div>

              {user?.phone && (
                <div className="flex items-center gap-3 text-base-content/70">
                  <HiPhone className="w-5 h-5 text-primary" />
                  <span>{user?.phone}</span>
                </div>
              )}

              {user?.address && (
                <div className="flex items-center gap-3 text-base-content/70">
                  <HiLocationMarker className="w-5 h-5 text-primary" />
                  <span>{user?.address}</span>
                </div>
              )}
            </div>

            {/* Additional Info */}
            <div className="mt-6 pt-4 border-t border-base-300">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-base-content/60">Member Since</p>
                  <p className="font-medium">
                    {new Date(user?.createdAt).toLocaleDateString('en-US', {
                      month: 'long',
                      year: 'numeric',
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-base-content/60">Status</p>
                  <p className="font-medium text-success capitalize">
                    {user?.status || 'Active'}
                  </p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </Card>
  );
};

export default ProfileCard;