CREATE TABLE `tenants` (
	`id` binary(16) PRIMARY KEY,
	`name` varchar(150) NOT NULL,
	`legal_name` varchar(200) NOT NULL,
	`cnpj` char(14) NOT NULL,
	`email` varchar(254) NOT NULL,
	`phone` varchar(20),
	`domain` varchar(253) NOT NULL,
	`is_active` boolean NOT NULL DEFAULT true,
	`created_at` datetime(3) NOT NULL DEFAULT (CURRENT_TIMESTAMP(3)),
	`updated_at` datetime(3) NOT NULL DEFAULT (CURRENT_TIMESTAMP(3)) ON UPDATE CURRENT_TIMESTAMP(3),
	`deleted_at` datetime(3),
	CONSTRAINT `uq_tenants_cnpj` UNIQUE INDEX(`cnpj`),
	CONSTRAINT `uq_tenants_domain` UNIQUE INDEX(`domain`)
);
--> statement-breakpoint
CREATE INDEX `idx_tenants_name` ON `tenants` (`name`);