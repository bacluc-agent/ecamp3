<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261224000000 extends AbstractMigration {
    #[\Override]
    public function getDescription(): string {
        return 'Remove database cascades from Period-owned relationships';
    }

    public function up(Schema $schema): void {
        $this->addSql('ALTER TABLE day DROP CONSTRAINT FK_E5A0299085CB41E9');
        $this->addSql('ALTER TABLE day_responsible DROP CONSTRAINT FK_81AC6A2D194EB424');
        $this->addSql('ALTER TABLE schedule_entry DROP CONSTRAINT FK_D7785D2C85CB41E9');
        $this->addSql('ALTER TABLE material_item DROP CONSTRAINT FK_4B73482B85CB41E9');
        $this->addSql('ALTER TABLE day ADD CONSTRAINT FK_E5A0299085CB41E9 FOREIGN KEY (periodId) REFERENCES period (id) NOT DEFERRABLE INITIALLY IMMEDIATE');
        $this->addSql('ALTER TABLE day_responsible ADD CONSTRAINT FK_81AC6A2D194EB424 FOREIGN KEY (dayId) REFERENCES day (id) NOT DEFERRABLE INITIALLY IMMEDIATE');
        $this->addSql('ALTER TABLE schedule_entry ADD CONSTRAINT FK_D7785D2C85CB41E9 FOREIGN KEY (periodId) REFERENCES period (id) NOT DEFERRABLE INITIALLY IMMEDIATE');
        $this->addSql('ALTER TABLE material_item ADD CONSTRAINT FK_4B73482B85CB41E9 FOREIGN KEY (periodId) REFERENCES period (id) NOT DEFERRABLE INITIALLY IMMEDIATE');
    }

    #[\Override]
    public function down(Schema $schema): void {
        $this->addSql('ALTER TABLE day DROP CONSTRAINT FK_E5A0299085CB41E9');
        $this->addSql('ALTER TABLE day_responsible DROP CONSTRAINT FK_81AC6A2D194EB424');
        $this->addSql('ALTER TABLE schedule_entry DROP CONSTRAINT FK_D7785D2C85CB41E9');
        $this->addSql('ALTER TABLE material_item DROP CONSTRAINT FK_4B73482B85CB41E9');
        $this->addSql('ALTER TABLE day ADD CONSTRAINT FK_E5A0299085CB41E9 FOREIGN KEY (periodId) REFERENCES period (id) ON DELETE CASCADE NOT DEFERRABLE INITIALLY IMMEDIATE');
        $this->addSql('ALTER TABLE day_responsible ADD CONSTRAINT FK_81AC6A2D194EB424 FOREIGN KEY (dayId) REFERENCES day (id) ON DELETE CASCADE NOT DEFERRABLE INITIALLY IMMEDIATE');
        $this->addSql('ALTER TABLE schedule_entry ADD CONSTRAINT FK_D7785D2C85CB41E9 FOREIGN KEY (periodId) REFERENCES period (id) ON DELETE CASCADE NOT DEFERRABLE INITIALLY IMMEDIATE');
        $this->addSql('ALTER TABLE material_item ADD CONSTRAINT FK_4B73482B85CB41E9 FOREIGN KEY (periodId) REFERENCES period (id) ON DELETE CASCADE NOT DEFERRABLE INITIALLY IMMEDIATE');
    }
}
