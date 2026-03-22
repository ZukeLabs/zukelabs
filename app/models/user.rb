# == Schema Information
#
# Table name: users
#
#  id             :bigint           not null, primary key
#  uid            :string           not null, indexed (unique)
#  provider       :string           not null
#  email          :string           not null, indexed (unique)
#  name           :string
#  avatar_url     :string
#  first_login_at :datetime
#  last_login_at  :datetime
#  created_at     :datetime         not null
#  updated_at     :datetime         not null
#

class User < ApplicationRecord
  validates :uid, presence: true, uniqueness: true
  validates :email, presence: true, uniqueness: true
  validates :provider, presence: true

  def self.from_omniauth(auth)
    user = find_or_initialize_by(uid: auth.uid, provider: auth.provider)
    user.email      = auth.info.email.downcase
    user.name       = auth.info.name
    user.avatar_url = auth.info.image
    user.first_login_at ||= Time.current
    user.last_login_at = Time.current
    user.save!
    user
  end
end
