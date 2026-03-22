class CreateProjects < ActiveRecord::Migration[8.0]
  def change
    create_table :projects do |t|
      t.string :name, null: false
      t.integer :project_type, null: false, default: 0  # enum: inhouse, consultancy
      t.integer :status, null: false, default: 0         # enum: ongoing, completed
      t.string :backend_host
      t.string :frontend_host
      t.string :tech_stack, array: true, default: []
      t.decimal :monthly_cost, precision: 10, scale: 2
      t.date :started_at
      t.date :finished_at
      t.string :secrets_location
      t.string :github_url
      t.text :notes

      t.timestamps
    end
  end
end
