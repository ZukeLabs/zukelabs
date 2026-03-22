# == Schema Information
#
# Table name: projects
#
#  id               :bigint           not null, primary key
#  name             :string           not null
#  project_type     :integer          not null, default(0)
#  status           :integer          not null, default(0)
#  backend_host     :string
#  frontend_host    :string
#  tech_stack       :string           is an Array
#  monthly_cost     :decimal(10, 2)
#  started_at       :date
#  finished_at      :date
#  secrets_location :string
#  github_url       :string
#  notes            :text
#  created_at       :datetime         not null
#  updated_at       :datetime         not null
#

class Project < ApplicationRecord
  enum :project_type, { inhouse: 0, consultancy: 1 }
  enum :status, { ongoing: 0, completed: 1 }

  validates :name, presence: true
  validates :project_type, presence: true
  validates :status, presence: true
  validates :monthly_cost, numericality: { greater_than_or_equal_to: 0 }, allow_nil: true
  validate :finished_at_after_started_at

  private

  def finished_at_after_started_at
    return unless started_at && finished_at
    errors.add(:finished_at, "must be after started_at") if finished_at < started_at
  end
end
