import React from 'react'
import { useTranslation } from 'react-i18next'

export default function I18nDemo() {
	const { t, i18n } = useTranslation()
	return (
		<div className="space-y-4">
			<h2 className="text-2xl font-semibold">{t('welcome')}</h2>
			<div className="flex items-center gap-2">
				<label className="text-sm text-gray-600">{t('language')}:</label>
				<select
					className="border rounded p-1"
					value={i18n.language}
					onChange={(e) => i18n.changeLanguage(e.target.value)}
				>
					<option value="en">English</option>
					<option value="hi">Hindi</option>
					<option value="mr">Marathi</option>
					<option value="gj">Gujarati</option>
					<option value="pn">Punjabi</option>
                    <option value="bg">Bengali</option>
					<option value="tm">Tamil</option>
					<option value="tg">Telugu</option>
					<option value="kn">Kannada</option>
					<option value="ml">Malayalam</option>``
					<option value="od">Odia</option>
				</select>
			</div>
		</div>
	)
}


