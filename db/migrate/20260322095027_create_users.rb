class CreateUsers < ActiveRecord::Migration[8.0]
  def change
    create_table :users do |t|
      t.string :uid
      t.string :provider
      t.string :email
      t.string :name
      t.string :avatar_url
      t.datetime :first_login_at
      t.datetime :last_login_at

      t.timestamps
    end
    add_index :users, :uid, unique: true
    add_index :users, :email, unique: true
  end
end
